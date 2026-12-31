import type { ReactNode } from 'react'

import '@/styles/globals.css'
import '@/styles/tetris.css'

import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { getMessages, getTranslations } from 'next-intl/server'

import profilePicture from '@/assets/avatar.jpg'
import { UmamiAnalytics } from '@/components/analytics/umami'
import { KonamiCodeGameTask } from '@/components/game/tasks/konami-code-task'
import { LocaleGameTask } from '@/components/game/tasks/locale-task'
import { Providers } from '@/components/providers'
import { CONTENT_UPDATED_AT, FULL_DATES } from '@/config/dates'
import { getSiteJsonLd } from '@/config/json-ld'
import { LINKS } from '@/config/links'
import { getLocalizedUrl } from '@/config/metadata'
import { isValidLocale, locales } from '@/i18n/config'
import { yearsFromThen } from '@/lib/dayjs'
import { env } from '@/lib/env'

interface RootLayoutProps {
	children: ReactNode
	params: Promise<{ locale: string }>
}

// The descriptions count years since a date, so the pages cannot stay as they were at build time
export const revalidate = 86400

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export const metadata: Metadata = {
	metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
	applicationName: 'Ricardo Augusto Kowalski',
	authors: { name: 'Ricardo Augusto Kowalski', url: env.NEXT_PUBLIC_APP_URL },
	generator: 'Next.js',
	formatDetection: { telephone: false },
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	colorScheme: 'light dark',
	themeColor: [
		{ media: '(prefers-color-scheme: dark)', color: '#000000' },
		{ media: '(prefers-color-scheme: light)', color: '#ffffff' },
	],
}

export default async function RootLayout({ children, params }: Readonly<RootLayoutProps>) {
	const { locale } = await params

	// Paths the proxy skips, such as a missing `/foo.png`, land here with an unknown locale
	if (!isValidLocale(locale)) notFound()

	const messages = await getMessages()
	const __ = await getTranslations('Seo')

	const jsonLd = getSiteJsonLd({
		url: env.NEXT_PUBLIC_APP_URL,
		pageUrl: getLocalizedUrl('/', locale),
		name: 'Ricardo Augusto Kowalski',
		description: __('description', { years: yearsFromThen(FULL_DATES.careerBirthday) }),
		jobTitle: __('jobTitle'),
		image: `${env.NEXT_PUBLIC_APP_URL}${profilePicture.src}`,
		sameAs: [LINKS.github, LINKS.behance, LINKS.linkedIn],
		locale,
		dateModified: CONTENT_UPDATED_AT,
	})

	return (
		<html
			lang={locale}
			translate="no"
			data-scroll-behavior="smooth"
			className="text-content-light dark:text-content-dark layout:overflow-hidden w-full scroll-smooth bg-white font-sans antialiased dark:bg-black"
			suppressHydrationWarning
		>
			<body className="text-content-light dark:text-content-dark layout:overflow-y-auto layout:snap-y layout:snap-mandatory layout:h-dvh w-full overflow-x-hidden scroll-smooth">
				<UmamiAnalytics />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

				<Providers i18n={{ messages, locale }}>
					<LocaleGameTask />
					<KonamiCodeGameTask />

					{children}
				</Providers>
			</body>
		</html>
	)
}
