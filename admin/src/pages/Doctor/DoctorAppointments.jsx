import { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import AppointmentList from '../../components/AppointmentList'

const DoctorAppointments = () => {
  const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment, confirmAppointment } = useContext(DoctorContext)
  const { slotDateFormat, calculateAge, currency } = useContext(AppContext)
  useEffect(() => { if (dToken) getAppointments() }, [dToken])
  return <main className='admin-list-page'><div className='admin-list-heading'><div><span>YOUR SCHEDULE</span><h1>Appointments</h1><p>Confirm new bookings and keep track of completed care.</p></div></div><AppointmentList appointments={appointments} slotDateFormat={slotDateFormat} calculateAge={calculateAge} currency={currency} onCancel={cancelAppointment} onConfirm={confirmAppointment} onComplete={completeAppointment} /></main>
}

export default DoctorAppointments
