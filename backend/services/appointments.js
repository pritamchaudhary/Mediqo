import appointmentModel from '../models/appointmentModel.js'
import doctorModel from '../models/doctorModel.js'

export const cancelAndReleaseAppointment = async (appointmentId, filter = {}) => {
    const appointment = await appointmentModel.findOneAndUpdate(
        { _id: appointmentId, cancelled: false, isCompleted: false, payment: false, ...filter },
        { $set: { cancelled: true } },
        { new: true }
    )
    if (!appointment) return false

    await doctorModel.updateOne(
        { _id: appointment.docId },
        { $pull: { [`slots_booked.${appointment.slotDate}`]: appointment.slotTime } }
    )
    return true
}
