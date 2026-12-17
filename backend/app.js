import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import {rateLimit} from 'express-rate-limit'
import { json } from 'node:stream/consumers'


const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json({limit: '1mb'}))

const apiLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false
})

app.use(apiLimit)

app.get('/healt', (req, res)=>{
    res.status(200).json({
        success: 'ok',
        message: 'Api conectada correctamente'
    })
})


app.use((err, req, res, next)=>{
    const status = err.status
    const message = err.message

    res.status(status).json({
        success: false,
        message: message
    })
})


export default app