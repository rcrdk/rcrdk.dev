import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { Contact } from '@/app/[locale]/(landing)/sections/contact'
import { Education } from '@/app/[locale]/(landing)/sections/education'
import { Experiences } from '@/app/[locale]/(landing)/sections/experiences'
import { Hero } from '@/app/[locale]/(landing)/sections/hero'
import { Questions } from '@/app/[locale]/(landing)/sections/questions'
import { Skills } from '@/app/[locale]/(landing)/sections/skills'
import { Header } from '@/components/common/header'
import { LazyScreensaver } from '@/components/common/lazy-screensaver'
import { LazySpecialDates } from '@/components/common/lazy-special-dates'
import { Nav } from '@/components/common/nav'
import { ScrollStart } from '@/components/common/scroll-start'
import { LazyGameDialog } from '@/components/game/dialog/lazy-game-dialog'
import { Anchor } from '@/components/ui/anchor'
import { Container } from '@/components/ui/container'
import { FULL_DATES } from '@/config/dates'
import { getLanguageAlternates, getLocalizedUrl } from '@/config/metadata'
import { getCurrentLocale } from '@/i18n/get-current-locale'
import { yearsFromThen } from '@/lib/dayjs'
import { env } from '@/lib/env'

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getCurrentLocale()
	const __ = await getTranslations('Seo')

	const title = __('title')
	const description = __('description', { years: yearsFromThen(FULL_DATES.careerBirthday) })
	const isPortuguese = locale === 'pt-br'
	const openGraphLocale = isPortuguese ? 'pt_BR' : 'en_US'
	const openGraphAlternateLocale = isPortuguese ? 'en_US' : 'pt_BR'
	const url = getLocalizedUrl('/', locale)

	return {
		title,
		description,
		keywords: __.raw('keywords'),
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				'max-image-preview': 'large',
				'max-snippet': -1,
				'max-video-preview': -1,
			},
		},
		openGraph: {
			title,
			description,
			url,
			siteName: 'Ricardo Augusto Kowalski',
			images: [
				{
					url: `${env.NEXT_PUBLIC_APP_URL}/opengraph-image.jpg`,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
			locale: openGraphLocale,
			alternateLocale: [openGraphAlternateLocale],
			type: 'website',
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [`${env.NEXT_PUBLIC_APP_URL}/twitter-image.jpg`],
		},
		alternates: {
			canonical: url,
			languages: getLanguageAlternates('/'),
		},
	}
}

export default async function HomePage() {
	return (
		<div className="layout:flex-row layout:items-start relative flex flex-col items-center">
			<main className="layout:self-stretch max-layout-breakpoint:overflow-hidden order-2 flex w-screen max-w-screen grow">
				<Container
					size="center"
					sideSpacing="lg"
					className="xs:pb-18 layout:pb-0 my-auto pb-14 sm:pb-20"
					classNameCenter="divide-y divide-black/10 sm:divide-y-0 dark:divide-white/15"
				>
					<Anchor id="about" />
					<Hero />

					<Anchor id="experiences" />
					<Experiences />

					<Anchor id="education" />
					<Education />

					<Anchor id="skills" />
					<Skills />

					<Anchor id="questions" />
					<Questions />

					<Anchor id="contact" />
					<Contact />
				</Container>
			</main>

			<Header />
			<Nav slot="page" />

			<ScrollStart />
			<LazyScreensaver />
			<LazySpecialDates />
			<LazyGameDialog />
		</div>
	)
}
