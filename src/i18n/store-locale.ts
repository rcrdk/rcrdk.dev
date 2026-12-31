import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, type LocalesType } from '@/i18n/config'

/** The proxy reads this cookie. Without it, `/` would send a Portuguese browser back to `/pt-br` */
export const storeLocale = (locale: LocalesType) => {
	document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=${LOCALE_COOKIE_MAX_AGE};SameSite=Lax`
}
