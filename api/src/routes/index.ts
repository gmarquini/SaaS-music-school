import { Router } from 'express'
import { userRoutes } from './userRoutes'
import { sessionRoutes } from './sessionRoutes'
import { coursesRoutes } from './coursesRoutes'
import { schoolRoutes } from './schoolRoutes'

import { authMiddleware } from '@/middlewares/authMiddleware'

const routes = Router()

routes.use('/users', userRoutes)
routes.use('/sessions', sessionRoutes)
routes.use('/courses', authMiddleware, coursesRoutes)
routes.use('/schools', authMiddleware, schoolRoutes)

export { routes }
