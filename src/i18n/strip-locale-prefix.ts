import { locales } from '@/i18n/config'

const LOCALE_PREFIX_PATTERN = new RegExp(`^/(${locales.join('|')})(?=/|$)`)

export const stripLocalePrefix = (pathname: string) => pathname.replace(LOCALE_PREFIX_PATTERN, '') || '/'
