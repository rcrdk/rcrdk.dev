import type { MetadataRoute } from 'next'

import { getLanguageAlternates, getLocalizedUrl } from '@/config/metadata'
import { routing } from '@/i18n/routing'

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date().toISOString()

	return routing.locales.map((locale) => ({
		url: getLocalizedUrl('/', locale),
		lastModified: now,
		changeFrequency: 'monthly',
		priority: 1,
		alternates: { languages: getLanguageAlternates('/') },
	}))
}
