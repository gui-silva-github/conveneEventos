import bodyParser from "body-parser"
import express from "express"
import { Request, Response, NextFunction } from "express"

import eventRoutes from "./routes/event.js"

const app: any = express()

const port: number = 3000

app.use(bodyParser.json())
app.use(express.static('public'))

app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, OPTIONS'
    )
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-Requested-With,content-type'
    )
    next()
})

app.use('/events', eventRoutes)

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
    const status = (error as any).status || 500
    const message = (error as any).message || 'Algo deu errado!'
    res.status(status).json({ message: message })
})

app.listen(port, () => {
    console.log(`Servidor rodando no endereço: http://localhost:${port}`)
})