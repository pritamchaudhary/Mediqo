import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import { cancelAndReleaseAppointment } from '../services/appointments.js';
import { trainingMode } from '../services/trainingMode.js';

// API for doctor Login 
const loginDoctor = async (req, res) => {

    try {

        const { email, password } = req.body
        if (!email || !password) return res.json({ success: false, message: 'Enter your email and password' })
        const user = await doctorModel.findOne({ email: email.toLowerCase().trim() })

        if (!user) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({ id: user._id, role: 'doctor' }, process.env.JWT_SECRET, { expiresIn: '7d' })
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: "Invalid credentials" })
        }


    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor appointments for doctor panel
const appointmentsDoctor = async (req, res) => {
    try {

        const { docId } = req.body
        const appointments = await appointmentModel.find({ docId })

        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to cancel appointment for doctor panel
const appointmentCancel = async (req, res) => {
    try {

        const { docId, appointmentId } = req.body

        if (await cancelAndReleaseAppointment(appointmentId, { docId })) {
            return res.json({ success: true, message: 'Appointment Cancelled' })
        }

        res.json({ success: false, message: 'Only unpaid upcoming appointments can be cancelled online' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to mark appointment completed for doctor panel
const appointmentComplete = async (req, res) => {
    try {

        const { docId, appointmentId } = req.body

        const appointmentData = await appointmentModel.findOneAndUpdate(
            { _id: appointmentId, docId, cancelled: false, confirmed: true, isCompleted: false },
            { isCompleted: true },
            { new: true }
        )
        if (appointmentData) {
            return res.json({ success: true, message: 'Appointment Completed' })
        }

        res.json({ success: false, message: 'Confirm the appointment before marking it completed' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

const appointmentConfirm = async (req, res) => {
    try {
        const { docId, appointmentId } = req.body
        const appointment = await appointmentModel.findOneAndUpdate(
            { _id: appointmentId, docId, cancelled: false, isCompleted: false, confirmed: { $ne: true } },
            { confirmed: true, confirmedAt: new Date() },
            { new: true }
        )
        if (!appointment) return res.json({ success: false, message: 'Appointment is unavailable or already confirmed' })
        res.json({ success: true, message: 'Appointment confirmed' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: 'Could not confirm appointment' })
    }
}

// API to get all doctors list for Frontend
const doctorList = async (req, res) => {
    try {

        const doctors = await doctorModel.find(trainingMode() ? {} : { isTestProfile: { $ne: true } }).select(['-password', '-email'])
        res.json({ success: true, doctors })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to change doctor availablity for Admin and Doctor Panel
const changeAvailablity = async (req, res) => {
    try {

        const { docId } = req.body

        const docData = await doctorModel.findById(docId)
        if (!docData) return res.json({ success: false, message: 'Doctor not found' })
        await doctorModel.findByIdAndUpdate(docId, { available: !docData.available })
        res.json({ success: true, message: 'Availablity Changed' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor profile for  Doctor Panel
const doctorProfile = async (req, res) => {
    try {

        const { docId } = req.body
        const profileData = await doctorModel.findById(docId).select('-password')

        res.json({ success: true, profileData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to update doctor profile data from  Doctor Panel
const updateDoctorProfile = async (req, res) => {
    try {

        const { docId, fees, address, available, about } = req.body
        const numericFees = Number(fees)
        if (!Number.isFinite(numericFees) || numericFees <= 0 || !address || typeof address.line1 !== 'string' || typeof about !== 'string' || !about.trim() || typeof available !== 'boolean') {
            return res.json({ success: false, message: 'Enter valid profile details' })
        }

        const updated = await doctorModel.findByIdAndUpdate(docId, { fees: numericFees, address, available, about: about.trim() }, { runValidators: true })
        if (!updated) return res.json({ success: false, message: 'Doctor not found' })

        res.json({ success: true, message: 'Profile Updated' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get dashboard data for doctor panel
const doctorDashboard = async (req, res) => {
    try {

        const { docId } = req.body

        const appointments = await appointmentModel.find({ docId })

        let earnings = 0

        appointments.map((item) => {
            if (!item.cancelled && (item.isCompleted || item.payment)) {
                earnings += item.amount
            }
        })

        let patients = []

        appointments.map((item) => {
            if (!patients.includes(item.userId)) {
                patients.push(item.userId)
            }
        })



        const dashData = {
            earnings,
            appointments: appointments.length,
            patients: patients.length,
            latestAppointments: appointments.reverse()
        }

        res.json({ success: true, dashData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export {
    loginDoctor,
    appointmentsDoctor,
    appointmentCancel,
    doctorList,
    changeAvailablity,
    appointmentComplete,
    appointmentConfirm,
    doctorDashboard,
    doctorProfile,
    updateDoctorProfile
}
