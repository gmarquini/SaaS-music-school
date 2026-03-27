import { Router } from 'express'
import { CoursesController } from '@/controllers/coursesController'

const coursesRoutes = Router()
const coursesController = new CoursesController()

coursesRoutes.post('/', coursesController.create)
coursesRoutes.get('/', coursesController.index)

export { coursesRoutes }
