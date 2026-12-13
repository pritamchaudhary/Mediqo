import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import userModel from "../models/userModel.js";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import { v2 as cloudinary } from 'cloudinary'
import stripe from "stripe";
import razorpay from 'razorpay';
import { cancelAndReleaseAppointment } from '../services/appointments.js';
import { validHmac } from '../services/paymentSignatures.js';
import { bookingTimeAliases, normalizeBookingTime, validateBookingSlot } from '../services/bookingSlots.js';

// Gateway Initialize
const getStripe = () => new stripe(process.env.STRIPE_SECRET_KEY)
const getRazorpay = () => new razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })

const paymentMethods = (req, res) => res.json({
    success: true,
    methods: {
        razorpay: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
        stripe: /^(sk|rk)_(test|live)_/.test(process.env.STRIPE_SECRET_KEY || '')
    }
})

// API to register user
const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        // checking for all data to register user
        if (!name || !email || !password) {
            return res.json({ success: false, message: 'Missing Details' })
        }

        // validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }
        if (await userModel.exists({ email: email.toLowerCase().trim() })) {
            return res.json({ success: false, message: 'An account with this email already exists' })
        }

        // validating strong password
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        // hashing user password
        const salt = await bcrypt.genSalt(10); // the more no. round the more time it will take
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()
        const token = jwt.sign({ id: user._id, role: 'patient' }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.json({ success: true, token })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.code === 11000 ? 'An account with this email already exists' : 'Could not create account' })
    }
}

// API to login user
const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;
        if (!email || !password) return res.json({ success: false, message: 'Enter your email and password' })
        const user = await userModel.findOne({ email: email.toLowerCase().trim() })

        if (!user) {
            return res.json({ success: false, message: "User does not exist" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({ id: user._id, role: 'patient' }, process.env.JWT_SECRET, { expiresIn: '7d' })
            res.json({ success: true, token })
        }
        else {
            res.json({ success: false, message: "Invalid credentials" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get user profile data
const getProfile = async (req, res) => {

    try {
        const { userId } = req.body
        const userData = await userModel.findById(userId).select('-password')

        res.json({ success: true, userData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to update user profile
const updateProfile = async (req, res) => {

    try {

        const { userId, name, phone, address, dob, gender } = req.body
        const imageFile = req.file

        if (!name || !phone || !dob || !gender) {
            return res.json({ success: false, message: "Data Missing" })
        }

        await userModel.findByIdAndUpdate(userId, { name, phone, address: JSON.parse(address), dob, gender })

        if (imageFile) {

            // upload image to cloudinary
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" })
            const imageURL = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId, { image: imageURL })
        }

        res.json({ success: true, message: 'Profile Updated' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to book appointment 
const bookAppointment = async (req, res) => {

    try {

        const { userId, docId, slotDate, slotTime: requestedTime } = req.body
        if (!validateBookingSlot(slotDate, requestedTime)) {
            return res.json({ success: false, message: 'Choose a valid appointment slot' })
        }
        const slotTime = normalizeBookingTime(requestedTime)
        const docData = await doctorModel.findById(docId).select("-password")
        if (!docData?.available) {
            return res.json({ success: false, message: 'Doctor Not Available' })
        }
        const userData = await userModel.findById(userId).select("-password")
        if (!userData) return res.json({ success: false, message: 'User not found' })
        const slotPath = `slots_booked.${slotDate}`
        const reserved = await doctorModel.updateOne(
            { _id: docId, available: true, [slotPath]: { $nin: bookingTimeAliases(slotTime) } },
            { $addToSet: { [slotPath]: slotTime } }
        )
        if (!reserved.modifiedCount) return res.json({ success: false, message: 'Slot Not Available' })
        const safeDocData = docData.toObject()
        delete safeDocData.slots_booked

        const appointmentData = {
            userId,
            docId,
            userData,
            docData: safeDocData,
            amount: docData.fees,
            slotTime,
            slotDate,
            date: Date.now()
        }

        const newAppointment = new appointmentModel(appointmentData)
        try {
            await newAppointment.save()
        } catch (error) {
            await doctorModel.updateOne({ _id: docId }, { $pull: { [slotPath]: slotTime } })
            throw error
        }

        res.json({ success: true, message: 'Appointment Booked' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to cancel appointment
const cancelAppointment = async (req, res) => {
    try {

        const { userId, appointmentId } = req.body
        if (!await cancelAndReleaseAppointment(appointmentId, { userId, payment: false })) {
            return res.json({ success: false, message: 'Only unpaid upcoming appointments can be cancelled online' })
        }

        res.json({ success: true, message: 'Appointment Cancelled' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get user appointments for frontend my-appointments page
const listAppointment = async (req, res) => {
    try {

        const { userId } = req.body
        const appointments = await appointmentModel.find({ userId })

        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to make payment of appointment using razorpay
const paymentRazorpay = async (req, res) => {
    try {

        const { appointmentId } = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)

        if (!appointmentData || appointmentData.userId !== req.body.userId || appointmentData.cancelled || appointmentData.payment) {
            return res.json({ success: false, message: 'Appointment Cancelled or not found' })
        }
        if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return res.json({ success: false, message: 'Razorpay is not configured' })

        if (appointmentData.razorpayOrderId) {
            const existingOrder = await getRazorpay().orders.fetch(appointmentData.razorpayOrderId)
            if (existingOrder.receipt === appointmentId && Number(existingOrder.amount) === appointmentData.amount * 100 && existingOrder.currency === (process.env.CURRENCY || 'INR')) {
                if (existingOrder.status === 'paid') {
                    await appointmentModel.findByIdAndUpdate(appointmentId, { payment: true })
                    return res.json({ success: false, message: 'Payment already completed' })
                }
                if (['created', 'attempted'].includes(existingOrder.status)) return res.json({ success: true, order: existingOrder, keyId: process.env.RAZORPAY_KEY_ID })
            }
        }

        // creating options for razorpay payment
        const options = {
            amount: appointmentData.amount * 100,
            currency: process.env.CURRENCY,
            receipt: appointmentId,
        }

        // creation of an order
        const order = await getRazorpay().orders.create(options)
        await appointmentModel.findByIdAndUpdate(appointmentId, { razorpayOrderId: order.id })

        res.json({ success: true, order, keyId: process.env.RAZORPAY_KEY_ID })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to verify payment of razorpay
const verifyRazorpay = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body
        const appointment = await appointmentModel.findOne({ razorpayOrderId: razorpay_order_id, userId: req.body.userId, cancelled: false })
        if (!appointment) return res.json({ success: false, message: 'Payment not found' })
        if (!razorpay_payment_id || !validHmac(`${appointment.razorpayOrderId}|${razorpay_payment_id}`, razorpay_signature, process.env.RAZORPAY_KEY_SECRET)) {
            return res.json({ success: false, message: 'Payment verification failed' })
        }
        const orderInfo = await getRazorpay().orders.fetch(razorpay_order_id)

        if (orderInfo.status === 'paid' && orderInfo.receipt === appointment.id && Number(orderInfo.amount) === appointment.amount * 100 && orderInfo.currency === (process.env.CURRENCY || 'INR')) {
            await appointmentModel.findByIdAndUpdate(appointment.id, { payment: true })
            res.json({ success: true, message: "Payment Successful" })
        }
        else {
            res.json({ success: false, message: 'Payment Failed' })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to make payment of appointment using Stripe
const paymentStripe = async (req, res) => {
    try {

        const { appointmentId } = req.body
        const origin = process.env.FRONTEND_URL

        const appointmentData = await appointmentModel.findById(appointmentId)

        if (!appointmentData || appointmentData.userId !== req.body.userId || appointmentData.cancelled || appointmentData.payment) {
            return res.json({ success: false, message: 'Appointment Cancelled or not found' })
        }
        if (!/^(sk|rk)_(test|live)_/.test(process.env.STRIPE_SECRET_KEY || '')) return res.json({ success: false, message: 'Stripe is not configured' })
        if (!origin) return res.json({ success: false, message: 'Payment return URL is not configured' })

        if (appointmentData.stripeSessionId) {
            const existingSession = await getStripe().checkout.sessions.retrieve(appointmentData.stripeSessionId)
            if (existingSession.client_reference_id === appointmentId && existingSession.amount_total === appointmentData.amount * 100 && existingSession.currency === (process.env.CURRENCY || 'INR').toLowerCase()) {
                if (existingSession.payment_status === 'paid') {
                    await appointmentModel.findByIdAndUpdate(appointmentId, { payment: true })
                    return res.json({ success: false, message: 'Payment already completed' })
                }
                if (existingSession.status === 'open' && existingSession.url) return res.json({ success: true, session_url: existingSession.url })
            }
        }

        const currency = (process.env.CURRENCY || 'INR').toLowerCase()

        const line_items = [{
            price_data: {
                currency,
                product_data: {
                    name: "Appointment Fees"
                },
                unit_amount: appointmentData.amount * 100
            },
            quantity: 1
        }]

        const session = await getStripe().checkout.sessions.create({
            success_url: `${origin}/verify?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/my-appointments`,
            line_items: line_items,
            mode: 'payment',
            client_reference_id: appointmentData.id,
        })
        await appointmentModel.findByIdAndUpdate(appointmentId, { stripeSessionId: session.id })

        res.json({ success: true, session_url: session.url });

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

const verifyStripe = async (req, res) => {
    try {

        const { sessionId, userId } = req.body
        const appointment = await appointmentModel.findOne({ stripeSessionId: sessionId, userId, cancelled: false })
        if (!appointment) return res.json({ success: false, message: 'Payment not found' })
        const session = await getStripe().checkout.sessions.retrieve(sessionId)
        if (session.payment_status !== 'paid' || session.client_reference_id !== appointment.id || session.amount_total !== appointment.amount * 100 || session.currency !== (process.env.CURRENCY || 'INR').toLowerCase()) {
            return res.json({ success: false, message: 'Payment not completed' })
        }
        await appointmentModel.findByIdAndUpdate(appointment.id, { payment: true })
        res.json({ success: true, message: 'Payment Successful' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

export {
    paymentMethods,
    loginUser,
    registerUser,
    getProfile,
    updateProfile,
    bookAppointment,
    listAppointment,
    cancelAppointment,
    paymentRazorpay,
    verifyRazorpay,
    paymentStripe,
    verifyStripe
}
