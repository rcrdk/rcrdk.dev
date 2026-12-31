'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'

/** Switching the locale does not navigate, so the title from `generateMetadata` keeps the previous language */
export function DocumentTitle() {
	const __ = useTranslations('Seo')
	const title = __('title')

	useEffect(() => {
		document.title = title
	}, [title])

	return null
}
