import { Router } from 'express'
import { SchoolController } from '@/controllers/schoolController'

const schoolRoutes = Router()
const schoolController = new SchoolController()

schoolRoutes.post('/', schoolController.create)

export { schoolRoutes }
