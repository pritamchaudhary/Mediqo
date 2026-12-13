import { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import AppointmentList from '../../components/AppointmentList'

const AllAppointments = () => {
  const { aToken, appointments, cancelAppointment, getAllAppointments } = useContext(AdminContext)
  const { slotDateFormat, calculateAge, currency } = useContext(AppContext)
  useEffect(() => { if (aToken) getAllAppointments() }, [aToken])
  return <main className='admin-list-page'><div className='admin-list-heading'><div><span>CARE SCHEDULE</span><h1>Appointments</h1><p>Review visits and manage cancellations.</p></div></div><AppointmentList appointments={appointments} slotDateFormat={slotDateFormat} calculateAge={calculateAge} currency={currency} onCancel={cancelAppointment} showDoctor /></main>
}

export default AllAppointments
