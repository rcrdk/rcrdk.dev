import type { NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'

import { LOCALE_COOKIE } from '@/i18n/config'
import { detectLocaleFromAcceptLanguage } from '@/i18n/detect-locale'
import { routing } from '@/i18n/routing'
import { stripLocalePrefix } from '@/i18n/strip-locale-prefix'

const handleLocaleRouting = createMiddleware(routing)

const NOINDEX_HEADER = 'noindex, nofollow, noarchive'
const STATIC_FILE_EXTENSION = /\.(avif|gif|ico|jpe?g|pdf|png|svg|webp)$/i

const IGNORE_PAGE_PATTERNS = [/^\/project\/([^/]+)$/, /^\/projects\/([^/]+)$/]

const isIgnorePagePath = (pathname: string) => {
	const matchedSlug = IGNORE_PAGE_PATTERNS.map((pattern) => pathname.match(pattern)?.at(1)).find(Boolean)
	if (!matchedSlug) return false

	const isStaticFile = STATIC_FILE_EXTENSION.test(matchedSlug)

	return !isStaticFile
}

export default async function proxy(request: NextRequest & { ip?: string }) {
	// Any Portuguese in `accept-language` wins, which differs from next-intl's own matching
	if (!request.cookies.has(LOCALE_COOKIE))
		request.cookies.set(LOCALE_COOKIE, detectLocaleFromAcceptLanguage(request.headers.get('accept-language')))

	const response = handleLocaleRouting(request)

	response.headers.set('x-forwarded-for', request.ip ?? '')

	if (isIgnorePagePath(stripLocalePrefix(request.nextUrl.pathname)))
		response.headers.set('X-Robots-Tag', NOINDEX_HEADER)

	return response
}

export const config = {
	matcher: ['/((?!api|_next|_vercel|stats|.*\\..*).*)'],
}
