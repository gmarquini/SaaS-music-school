import { Router } from 'express'
import { userRoutes } from './userRoutes'
import { sessionRoutes } from './sessionRoutes'

const routes = Router()

routes.use('/users', userRoutes)
routes.use('/sessions', sessionRoutes)

export { routes }
