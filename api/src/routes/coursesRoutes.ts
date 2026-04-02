import { Router } from 'express'
import { CoursesController } from '@/controllers/coursesController'

const coursesRoutes = Router()
const coursesController = new CoursesController()

coursesRoutes.post('/', coursesController.create)
coursesRoutes.get('/', coursesController.index)
coursesRoutes.get('/:id', coursesController.show)
coursesRoutes.patch('/:id', coursesController.update)
coursesRoutes.delete('/:id', coursesController.remove)

coursesRoutes.post('/:courseId/:studentId', coursesController.addStudent)
coursesRoutes.delete('/:courseId/:studentId', coursesController.removeStudent)

export { coursesRoutes }
