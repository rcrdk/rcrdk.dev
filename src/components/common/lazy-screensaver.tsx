'use client'

import dynamic from 'next/dynamic'

import { useGame } from '@/hooks/use-game'

const Screensaver = dynamic(
	() => import('@/components/common/screensaver').then((module) => ({ default: module.Screensaver })),
	{ ssr: false },
)

export function LazyScreensaver() {
	const { isGameActive, showGameDialog, showGameTetris } = useGame()

	const shouldMount = isGameActive && !showGameDialog && !showGameTetris

	// Its GIFs are heavy, so only players download them
	if (!shouldMount) return null

	return <Screensaver />
}
