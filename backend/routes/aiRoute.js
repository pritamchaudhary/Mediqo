import express from 'express'
import { suggestSpecialty } from '../services/specialtyGuide.js'

const aiRouter = express.Router()
const requests = new Map()

aiRouter.post('/specialty-guide', async (req, res) => {
    const question = req.body?.question
    if (typeof question !== 'string' || question.trim().length < 3 || question.length > 300) {
        return res.status(400).json({ success: false, message: 'Enter a short question (3–300 characters)' })
    }
    const ip = req.ip
    const now = Date.now()
    const recent = (requests.get(ip) || []).filter(time => now - time < 60_000)
    if (recent.length >= 5) return res.status(429).json({ success: false, message: 'Please wait a minute before trying again' })
    recent.push(now)
    requests.set(ip, recent)
    if (requests.size > 5000) requests.clear()
    try {
        const speciality = await suggestSpecialty(question.trim())
        res.json({ success: true, speciality })
    } catch (error) {
        res.status(503).json({ success: false, message: error.message === 'AI guide is not configured' ? error.message : 'AI guide is temporarily unavailable' })
    }
})

export default aiRouter
