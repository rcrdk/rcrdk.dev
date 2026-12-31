'use client'

import type { ComponentRef, MouseEvent, Ref } from 'react'

import type { LocalesType } from '@/i18n/config'
import { getPathname } from '@/i18n/navigation'
import { storeLocale } from '@/i18n/store-locale'
import { cn } from '@/utils'

interface LocaleSwitcherItemProps {
	locale: LocalesType
	title: string
	acronym: string
	isActive: boolean
	onSelect: VoidFunction
	itemRef: Ref<ComponentRef<'a'>>
}

export function LocaleSwitcherItem({
	locale,
	title,
	acronym,
	isActive,
	onSelect,
	itemRef,
}: Readonly<LocaleSwitcherItemProps>) {
	// The link is there for crawlers and new tabs. A plain click switches in place, so the game keeps running
	function handleClick(event: MouseEvent) {
		const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

		if (opensElsewhere) {
			storeLocale(locale)
			return
		}

		event.preventDefault()
		onSelect()
	}

	function handleAuxClick(event: MouseEvent) {
		if (event.button === 1) storeLocale(locale)
	}

	return (
		<a
			href={getPathname({ href: '/', locale })}
			hrefLang={locale}
			ref={itemRef}
			tabIndex={isActive ? -1 : undefined}
			aria-current={isActive ? 'true' : undefined}
			className={cn(
				'group squircle-rounded relative z-10 flex size-8 items-center justify-center rounded-xl transition-[background-color,box-shadow,transform] duration-200 ease-out outline-none select-none',
				isActive && 'pointer-events-none',
				!isActive &&
					'cursor-pointer hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black/10 active:scale-95 dark:hover:bg-white/5 dark:focus-visible:ring-white/30',
			)}
			onClick={handleClick}
			onAuxClick={handleAuxClick}
		>
			<abbr
				title={title}
				className={cn(
					'text-sm font-semibold no-underline transition-colors duration-200 ease-out',
					isActive
						? 'text-black dark:text-white'
						: 'text-black/60 group-hover:text-black dark:text-white/60 dark:group-hover:text-white',
				)}
			>
				{acronym}
			</abbr>
		</a>
	)
}
