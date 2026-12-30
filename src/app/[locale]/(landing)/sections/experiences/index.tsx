'use client'

import { useTranslations } from 'next-intl'

import { HistoryListMobile } from '@/app/[locale]/(landing)/components/history-list-mobile'
import { LazyHistorySliderDesktop } from '@/app/[locale]/(landing)/components/history-slider-desktop/lazy'
import { Section } from '@/components/ui/section'
import { APP_CONFIG } from '@/config/app'
import { PROJECTS } from '@/data/projects/index'
import { useWindowSize } from '@/hooks/use-window-size'
import { enrichHistoryWithProjects, toHistoryItems } from '@/utils'

export function Experiences() {
	const __ = useTranslations('Experiences')
	const { width } = useWindowSize()

	const isDesktop = width >= APP_CONFIG.DESKTOP_LAYOUT_BREAKPOINT

	const { list, ...rest } = {
		list: toHistoryItems(__.raw('list')),
		title: __('title'),
		buttonNextSlideText: __('scrollButton'),
		text: __.raw('text'),
	}

	const listWithProjects = enrichHistoryWithProjects(list, PROJECTS)

	return (
		<Section>
			{isDesktop && <LazyHistorySliderDesktop list={listWithProjects} section="experiences" {...rest} />}
			{!isDesktop && <HistoryListMobile {...rest} list={listWithProjects} />}
		</Section>
	)
}
