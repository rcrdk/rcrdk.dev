import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'

import { ignorePagesRobots } from '@/config/metadata'

export async function generateMetadata(): Promise<Metadata> {
	const __ = await getTranslations('NotFound')

	return { title: __('title'), robots: ignorePagesRobots }
}

// Without this route, unknown URLs would miss the root layout and its translations
export default function UnknownPage() {
	notFound()
}
