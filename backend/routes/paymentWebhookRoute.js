import express from 'express'
import Stripe from 'stripe'
import appointmentModel from '../models/appointmentModel.js'

const router = express.Router()

router.post('/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) return res.sendStatus(503)
  let event
  try {
    event = new Stripe(process.env.STRIPE_SECRET_KEY).webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET)
  } catch {
    return res.sendStatus(400)
  }
  if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type)) return res.sendStatus(200)
  const session = event.data.object
  if (session.payment_status !== 'paid') return res.sendStatus(200)
  try {
    const appointment = await appointmentModel.findOne({ stripeSessionId: session.id, cancelled: false })
    if (!appointment || session.client_reference_id !== appointment.id || session.amount_total !== appointment.amount * 100 || session.currency !== (process.env.CURRENCY || 'INR').toLowerCase()) return res.sendStatus(400)
    await appointmentModel.updateOne({ _id: appointment.id, payment: false }, { payment: true })
    return res.sendStatus(200)
  } catch {
    return res.sendStatus(500)
  }
})

export default router
