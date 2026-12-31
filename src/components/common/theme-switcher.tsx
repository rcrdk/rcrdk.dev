'use client'

import { Suspense, use, useEffect } from 'react'
import { IconMoon, IconSun, IconSunMoon } from '@tabler/icons-react'
import { AnimatePresence } from 'motion/react'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { browser } from 'react-dom'

import { MotionSpan } from '@/components/animated/motion'
import { Button } from '@/components/ui/button'
import { DEFAULT_MOTION_TWEEN_CONFIG } from '@/config/motion'
import { useGame } from '@/hooks/use-game'

const DISABLE_TRANSITIONS_DELAY = 100

function ThemeSwitcherButton() {
	// The saved theme only exists in the browser
	use(browser())

	const __ = useTranslations('Default')
	const { setTheme, theme: currentTheme, systemTheme: deviceTheme } = useTheme()
	const { onCompleteTask } = useGame()

	const systemTheme = { mode: 'system', title: __('mode.default'), Icon: IconSunMoon }

	const themesAvailable = [
		systemTheme,
		{ mode: 'light', title: __('mode.light'), Icon: IconSun },
		{ mode: 'dark', title: __('mode.dark'), Icon: IconMoon },
	]

	const getActiveTheme = themesAvailable.find((theme) => theme.mode === currentTheme) ?? systemTheme

	function handleChangeTheme() {
		document.documentElement.classList.add('disable-transitions')

		onCompleteTask('switch-theme')

		// Starts with the theme that looks different from the device, and ends back in "system"
		if (currentTheme === 'system') return setTheme(deviceTheme === 'dark' ? 'light' : 'dark')
		if (currentTheme !== deviceTheme) return setTheme(deviceTheme ?? 'system')

		setTheme('system')
	}

	useEffect(() => {
		const timer = setTimeout(
			() => document.documentElement.classList.remove('disable-transitions'),
			DISABLE_TRANSITIONS_DELAY,
		)
		return () => clearTimeout(timer)
	}, [currentTheme])

	const { title, Icon } = getActiveTheme

	return (
		<Button aria-label={title} onClick={handleChangeTheme} variant="discret" icon>
			<div className="relative size-6">
				<AnimatePresence initial={false} mode="wait">
					<MotionSpan
						key={currentTheme ?? 'system'}
						className="absolute inset-0 flex items-center justify-center"
						initial={{ opacity: 0, scale: 0.6 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.6 }}
						transition={{ ...DEFAULT_MOTION_TWEEN_CONFIG, duration: 0.15 }}
					>
						<Icon aria-hidden className="size-5" />
					</MotionSpan>
				</AnimatePresence>
			</div>
		</Button>
	)
}

export function ThemeSwitcher() {
	return (
		<Suspense
			fallback={
				<Button as="div" variant="discret" className="pointer-events-none opacity-60" icon>
					<IconSunMoon aria-hidden />
				</Button>
			}
		>
			<ThemeSwitcherButton />
		</Suspense>
	)
}
