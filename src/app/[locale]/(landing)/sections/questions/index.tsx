'use client'

import { useTranslations } from 'next-intl'

import { AnimatedContent } from '@/components/animated/animated-content'
import { Section } from '@/components/ui/section'
import { FULL_DATES } from '@/config/dates'
import { yearsFromThen } from '@/lib/dayjs'

type QuestionItem = { question: string; answer: string }

const toQuestionItems = (value: unknown): QuestionItem[] => (Array.isArray(value) ? value : [])

export function Questions() {
	const __ = useTranslations('Questions')

	const years = yearsFromThen(FULL_DATES.careerBirthday)
	const questions = toQuestionItems(__.raw('list'))

	return (
		<Section>
			<AnimatedContent>
				<h2 className="layout:mb-8 font-heading xs:text-5xl mb-8 block text-4xl font-black tracking-tight text-balance sm:mb-12 sm:text-7xl lg:text-6xl dark:text-white">
					{__('title')}
				</h2>
			</AnimatedContent>

			<AnimatedContent>
				<dl className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
					{questions.map(({ question, answer }) => (
						<div key={question}>
							<dt className="mb-2 text-lg leading-snug font-semibold text-balance dark:text-white">{question}</dt>
							<dd
								className="leading-relaxed text-pretty [&_a]:underline"
								dangerouslySetInnerHTML={{ __html: answer.replace('{years}', String(years)) }}
							/>
						</div>
					))}
				</dl>
			</AnimatedContent>
		</Section>
	)
}
