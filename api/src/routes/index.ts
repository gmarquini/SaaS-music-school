import { Router } from 'express'
import { userRoutes } from './userRoutes'
import { sessionRoutes } from './sessionRoutes'
import { coursesRoutes } from './coursesRoutes'

import { authMiddleware } from '@/middlewares/authMiddleware'

const routes = Router()

routes.use('/users', userRoutes)
routes.use('/sessions', sessionRoutes)
routes.use('/courses', authMiddleware, coursesRoutes)

export { routes }
