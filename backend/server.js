import express from "express"
import cors from 'cors'
import 'dotenv/config'
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import doctorRouter from "./routes/doctorRoute.js"
import adminRouter from "./routes/adminRoute.js"
import aiRouter from './routes/aiRoute.js'
import paymentWebhookRouter from './routes/paymentWebhookRoute.js'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// app config
const app = express()
const port = process.env.PORT || 4000

// middlewares
app.use('/api/webhooks', paymentWebhookRouter)
app.use(express.json({ limit: '1mb' }))
app.use('/seed-portraits', express.static(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../frontend/src/assets'), { maxAge: '1d' }))
const allowedOrigins = [process.env.FRONTEND_URL, process.env.ADMIN_URL].filter(Boolean)
if (process.env.NODE_ENV === 'production' && (!process.env.MONGODB_URI || !process.env.JWT_SECRET || !allowedOrigins.length)) {
    throw new Error('Production requires MONGODB_URI, JWT_SECRET, and at least one allowed origin')
}
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : ['http://localhost:5173', 'http://localhost:5174'] }))

// api endpoints
app.use("/api/user", userRouter)
app.use("/api/admin", adminRouter)
app.use("/api/doctor", doctorRouter)
app.use('/api/ai', aiRouter)

app.get("/health", (req, res) => {
  res.json({ status: 'ok' })
});

try {
    await connectDB()
    connectCloudinary()
    app.listen(port, () => console.log(`Server started on PORT:${port}`))
} catch (error) {
    console.error('Server startup failed:', error.message)
    process.exitCode = 1
}
