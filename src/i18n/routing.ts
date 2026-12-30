import { defineRouting } from 'next-intl/routing'

import { defaultLocale, LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, locales } from '@/i18n/config'

export const routing = defineRouting({
	locales,
	defaultLocale,
	localePrefix: 'as-needed',
	localeCookie: { name: LOCALE_COOKIE, maxAge: LOCALE_COOKIE_MAX_AGE },
	// `hreflang` comes from each page's metadata
	alternateLinks: false,
})
