#!/usr/bin/env node
/**
 * PreToolUse hook for Bash.
 *
 * Denies GitHub CLI calls that skip the gh-personal alias, and asks before
 * skipping git hooks or force pushing. It catches mistakes; it is not a
 * security boundary.
 */

import { realpathSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const GH_REASON =
	"Use the personal GitHub alias in an interactive zsh instead: zsh -ic 'gh-personal …'. Never call gh or gh-myside directly."
const NO_VERIFY_REASON = 'This skips git hooks. Confirm only if you asked for it.'
const OTHER_DIRECTORY_REASON = 'This commits or pushes in a directory or with settings given on the command line. Confirm only if you asked for it.'
const FORCE_PUSH_REASON = 'This force pushes and can overwrite remote commits. Confirm only if you asked for it.'

const SHELLS = new Set(['zsh', 'bash', 'sh'])
const FORBIDDEN_CLIS = new Set(['gh', 'gh-myside'])

/** Words that can stand in front of the real command. */
const PREFIXES = new Set(
	'! { if then elif else while until do time timeout nice sudo env command exec nohup xargs builtin'.split(' '),
)
const PREFIX_FLAGS_WITH_VALUE = {
	sudo: new Set(['-u', '-g']),
	env: new Set(['-u', '-C']),
	nice: new Set(['-n']),
	timeout: new Set(['-k', '-s']),
	xargs: new Set(['-n', '-I', '-P', '-L', '-s', '-d', '-E', '-J', '-R']),
}

const GIT_FLAGS_WITH_VALUE = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace'])
const COMMIT_FLAGS_WITH_VALUE = new Set(
	'-m -F -C -c -t --message --file --author --date --template --reuse-message --reedit-message --fixup --squash --trailer --cleanup'.split(
		' ',
	),
)
const PUSH_FLAGS_WITH_VALUE = new Set(['-o', '--push-option', '--repo', '--receive-pack', '--exec'])

const HEREDOC_START = /^<<(-?)[ \t]*(?:'([^'\n]+)'|"([^"\n]+)"|\\?([\w.-]+))/

const skipHeredocBodies = (source, start, heredocs) => {
	let index = start

	for (const { delimiter, stripsTabs } of heredocs) {
		while (index < source.length) {
			const lineEnd = source.indexOf('\n', index)
			const end = lineEnd === -1 ? source.length : lineEnd
			const line = source.slice(index, end)
			index = Math.min(end + 1, source.length)

			if ((stripsTabs ? line.replace(/^\t+/, '') : line) === delimiter) break
		}
	}

	return index
}

const REDIRECTION = /^(?:\d*|&)[<>]/
const REDIRECTION_OPERATOR = /^(?:\d*|&)(?:>>?|<|<>)$/
const ARRAY_START = /^\w+\+?=$/

/** True inside [[ … ]], where parentheses and pipes belong to the test. */
const isInTest = (words, word) => words.lastIndexOf('[[') > words.lastIndexOf(']]') && word !== ']]'

/**
 * Splits shell source into commands, each a list of unquoted words. Commands
 * inside $(…), backticks, and (…) are added as commands of their own. Quoted
 * text, heredoc bodies, arrays, tests, and case patterns are never treated as
 * commands.
 */
const parseCommands = (source, start = 0, terminator = null) => {
	const commands = []
	let words = []
	let word = null
	let heredocs = []
	let index = start
	let isArray = false
	let caseDepth = 0
	let isCasePattern = false

	const endWord = () => {
		if (word === null) return

		if (word === 'esac' && caseDepth > 0 && words.length === 0) {
			caseDepth -= 1
			isCasePattern = false
		} else words.push(word)

		word = null

		if (words.at(-1) === 'in' && words.at(-3) === 'case' && stripPrefixes(words).length === 3) {
			caseDepth += 1
			isCasePattern = true
			words = []
		}
	}
	const endCommand = () => {
		endWord()
		if (words.length > 0) commands.push(words)
		words = []
	}
	const append = (text) => {
		word = (word ?? '') + text
	}
	const parseNested = (from, end) => {
		const nested = parseCommands(source, from, end)
		commands.push(...nested.commands)
		return nested.index
	}

	while (index < source.length) {
		const char = source[index]
		const next = source[index + 1]

		if (char === terminator && !isArray && !isCasePattern && !isInTest(words, word)) {
			index += 1
			break
		}

		if (char === '\\') {
			if (next !== '\n') append(next ?? '')
			index += 2
		} else if (char === "'") {
			const end = source.indexOf("'", index + 1)
			const stop = end === -1 ? source.length : end
			append(source.slice(index + 1, stop))
			index = stop + 1
		} else if (char === '"') {
			append('')
			index += 1

			while (index < source.length && source[index] !== '"') {
				if (source[index] === '\\') {
					append(source[index + 1] ?? '')
					index += 2
				} else if (source.startsWith('$(', index)) index = parseNested(index + 2, ')')
				else if (source[index] === '`' && terminator !== '`') index = parseNested(index + 1, '`')
				else {
					append(source[index])
					index += 1
				}
			}

			index += 1
		} else if (char === '$' && next === '(') {
			append('')
			index = parseNested(index + 2, ')')
		} else if (char === '`') {
			append('')
			index = parseNested(index + 1, '`')
		} else if (isArray) {
			append(char)
			isArray = char !== ')'
			index += 1
		} else if (char === '(' && ARRAY_START.test(word ?? '')) {
			append(char)
			isArray = true
			index += 1
		} else if (/[()|&;<>]/.test(char) && isInTest(words, word)) {
			append(char)
			index += 1
		} else if (char === '#' && word === null) {
			const lineEnd = source.indexOf('\n', index)
			index = lineEnd === -1 ? source.length : lineEnd
		} else if (source.startsWith('<<<', index)) {
			endWord()
			index += 3
		} else if (char === '<' && next === '<') {
			const match = source.slice(index).match(HEREDOC_START)
			endWord()
			if (match) heredocs.push({ delimiter: match[2] ?? match[3] ?? match[4], stripsTabs: match[1] === '-' })
			index += match ? match[0].length : 2
		} else if (char === '\n') {
			if (isCasePattern) endWord()
			else endCommand()
			index = skipHeredocBodies(source, index + 1, heredocs)
			heredocs = []
		} else if (isCasePattern && /[()|&;]/.test(char)) {
			endWord()
			index += 1

			if (char === ')') {
				words = []
				isCasePattern = false
			}
		} else if (caseDepth > 0 && /^;[;&]/.test(source.slice(index, index + 2))) {
			endCommand()
			isCasePattern = true
			index += 2
		} else if (char === '&' && (source[index - 1] === '>' || next === '>')) {
			append(char)
			index += 1
		} else if (';|&'.includes(char)) {
			endCommand()
			index += 1
		} else if (char === '(') {
			endCommand()
			index = parseNested(index + 1, ')')
		} else if (char === ')') {
			endCommand()
			index += 1
		} else if (/\s/.test(char)) {
			endWord()
			index += 1
		} else {
			append(char)
			index += 1
		}
	}

	endCommand()
	return { commands, index }
}

const stripPrefixes = (words) => {
	let rest = words

	while (rest.length > 0) {
		const first = rest[0]

		if (/^\w+=/.test(first)) {
			rest = rest.slice(1)
			continue
		}

		if (REDIRECTION.test(first)) {
			rest = rest.slice(REDIRECTION_OPERATOR.test(first) ? 2 : 1)
			continue
		}

		const name = basename(first)
		if (!PREFIXES.has(name)) return rest
		if (name === 'command' && /^-[vV]/.test(rest[1] ?? '')) return []

		rest = rest.slice(1)
		while (rest[0]?.startsWith('-')) rest = rest.slice(PREFIX_FLAGS_WITH_VALUE[name]?.has(rest[0]) ? 2 : 1)
		if (name === 'timeout') rest = rest.slice(1)
	}

	return rest
}

/** Drops the values of flags such as -m, so their text is not read as a flag. */
const dropFlagValues = (args, flagsWithValue) =>
	args.filter((_arg, position) => {
		const previous = args[position - 1]
		if (position === 0) return true
		if (flagsWithValue.has(previous)) return false

		const isCluster = /^-[a-zA-Z]{2,}$/.test(previous)
		return !(isCluster && flagsWithValue.has(`-${previous.at(-1)}`))
	})

/** True when a short flag appears in a group such as -anm, before any flag that takes the rest as its value. */
const hasShortFlag = (args, flag, valueFlags) =>
	args.some((arg) => {
		if (!/^-[a-zA-Z]/.test(arg)) return false

		const position = arg.indexOf(flag, 1)
		return position > 0 && ![...arg.slice(1, position)].some((char) => valueFlags.includes(char))
	})

const evaluateGit = (args) => {
	let rest = args
	while (rest[0]?.startsWith('-')) rest = rest.slice(GIT_FLAGS_WITH_VALUE.has(rest[0]) ? 2 : 1)

	const [subcommand, ...options] = rest

	if (subcommand === 'commit') {
		const flags = dropFlagValues(options, COMMIT_FLAGS_WITH_VALUE)
		const skipsHooks = flags.includes('--no-verify') || hasShortFlag(flags, 'n', 'mFCctuS')
		if (skipsHooks) return { decision: 'ask', reason: NO_VERIFY_REASON }
	}

	if (subcommand === 'push') {
		const flags = dropFlagValues(options, PUSH_FLAGS_WITH_VALUE)
		const isForced =
			flags.some((flag) => /^--(mirror|force(-with-lease(=.*)?)?)$/.test(flag) || /^\+./.test(flag)) ||
			hasShortFlag(flags, 'f', 'o')

		if (isForced) return { decision: 'ask', reason: FORCE_PUSH_REASON }
		if (flags.includes('--no-verify')) return { decision: 'ask', reason: NO_VERIFY_REASON }
	}

	// Permission rules such as Bash(git commit:*) match from the start, so they miss git -C <dir> commit.
	const hasGlobalFlags = rest.length < args.length
	const isPublishing = subcommand === 'commit' || subcommand === 'push'

	return hasGlobalFlags && isPublishing
		? { decision: 'ask', reason: OTHER_DIRECTORY_REASON }
		: { decision: 'allow' }
}

const evaluateWords = (words) => {
	const [executable, ...args] = stripPrefixes(words)
	if (!executable) return { decision: 'allow' }

	const name = basename(executable)

	if (FORBIDDEN_CLIS.has(name)) return { decision: 'deny', reason: GH_REASON }
	if (name === 'git') return evaluateGit(args)
	if (name === 'eval') return evaluateCommand(args.join(' '))

	if (SHELLS.has(name)) {
		const flagPosition = args.findIndex((arg) => /^-[a-z]*c$/.test(arg))
		if (flagPosition !== -1) return evaluateCommand(args[flagPosition + 1] ?? '')
	}

	return { decision: 'allow' }
}

export const evaluateCommand = (command) => {
	const results = parseCommands(command).commands.map(evaluateWords)

	return (
		results.find(({ decision }) => decision === 'deny') ??
		results.find(({ decision }) => decision === 'ask') ?? { decision: 'allow' }
	)
}

const readCommand = (input) => {
	try {
		return JSON.parse(input).tool_input?.command ?? ''
	} catch {
		return ''
	}
}

const main = async () => {
	const chunks = []
	for await (const chunk of process.stdin) chunks.push(chunk)

	const { decision, reason } = evaluateCommand(readCommand(Buffer.concat(chunks).toString('utf8')))
	if (decision === 'allow') return

	const hookSpecificOutput = {
		hookEventName: 'PreToolUse',
		permissionDecision: decision,
		permissionDecisionReason: reason,
	}
	console.log(JSON.stringify({ hookSpecificOutput }))
}

const isEntryPoint = process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)

if (isEntryPoint) await main()
