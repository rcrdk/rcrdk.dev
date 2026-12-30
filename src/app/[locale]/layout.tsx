import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'

import { isValidLocale } from '@/i18n/config'

interface LocaleLayoutProps {
	children: ReactNode
	params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Readonly<LocaleLayoutProps>) {
	const { locale } = await params

	// Paths the proxy skips, such as a missing `/foo.png`, land here with an unknown locale
	if (!isValidLocale(locale)) notFound()

	return children
}
