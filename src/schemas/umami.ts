import { z } from 'zod'

export const umamiEventSchema = z
	.string()
	.transform((body, context) => {
		try {
			return JSON.parse(body) as unknown
		} catch {
			context.addIssue({ code: 'custom', message: 'Invalid JSON' })
			return z.NEVER
		}
	})
	.pipe(z.object({ payload: z.object({ website: z.string() }) }))
