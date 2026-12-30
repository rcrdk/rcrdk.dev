import type { Metadata } from 'next'

import type { LocalesType } from '@/i18n/config'
import { getPathname } from '@/i18n/navigation'
import { env } from '@/lib/env'

export const ignorePagesRobots: NonNullable<Metadata['robots']> = {
	index: false,
	follow: false,
	nocache: true,
	googleBot: {
		index: false,
		follow: false,
		noimageindex: true,
	},
}

export const getLocalizedUrl = (href: string, locale: LocalesType) => {
	const pathname = getPathname({ href, locale })

	return `${env.NEXT_PUBLIC_APP_URL}${pathname === '/' ? '' : pathname}`
}

export const getLanguageAlternates = (href: string) => ({
	en: getLocalizedUrl(href, 'en'),
	'pt-BR': getLocalizedUrl(href, 'pt-br'),
	'x-default': getLocalizedUrl(href, 'en'),
})
