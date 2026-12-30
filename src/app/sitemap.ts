import type { MetadataRoute } from 'next'

import { CONTENT_UPDATED_AT } from '@/config/dates'
import { getLanguageAlternates, getLocalizedUrl } from '@/config/metadata'
import { routing } from '@/i18n/routing'

export default function sitemap(): MetadataRoute.Sitemap {
	return routing.locales.map((locale) => ({
		url: getLocalizedUrl('/', locale),
		lastModified: CONTENT_UPDATED_AT,
		changeFrequency: 'monthly',
		priority: 1,
		alternates: { languages: getLanguageAlternates('/') },
	}))
}
