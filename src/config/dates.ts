import { isLeapYearCheck } from '@/lib/dayjs'

// Update by hand only when the visible content changes. Used by the sitemap and the structured data.
export const CONTENT_UPDATED_AT = '2026-12-30'

export const DATES = {
	bithday: '03-03',
	careerBirthday: '05-02',
	coffeeDay: '04-14',
	publicistDay: '02-01',
	developersDay: isLeapYearCheck() ? '09-12' : '09-13',
	brazilianHrDay: '06-03',
	internationalHrDay: '05-20',
	cssReleaseDate: '12-17',
}

export const FULL_DATES: Record<string, `${string}-${string}-${string}`> = {
	birthday: '1996-03-03',
	careerBirthday: '2013-05-02',
	cssReleaseDate: '1996-12-17',
}
