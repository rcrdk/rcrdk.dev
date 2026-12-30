import { z } from 'zod'

import { ALL_GAME_TASKS, type GameTaskTypes } from '@/data/game-tasks'

// Hidden tasks stay valid, so visitors keep the points when a task comes back
const GAME_TASK_IDS = new Set<string>(ALL_GAME_TASKS.map((task) => task.id))

const isGameTaskType = (value: string): value is GameTaskTypes => GAME_TASK_IDS.has(value)

export const gameTasksCompletedSchema = z.array(z.string()).transform((tasks) => tasks.filter(isGameTaskType))
