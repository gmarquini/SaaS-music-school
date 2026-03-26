import express from 'express'
import { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import { routes } from './routes'
import { errorHandling } from './middlewares/errorHandling'

const app = express()

app.use(cors())
app.use(express.json())
app.use(routes)

app.use(errorHandling)

export { app }
