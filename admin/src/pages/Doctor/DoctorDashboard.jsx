import { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const DoctorDashboard = () => {
  const { dToken, dashData, getDashData, cancelAppointment, confirmAppointment, completeAppointment } = useContext(DoctorContext)
  const { slotDateFormat, currency } = useContext(AppContext)
  useEffect(() => { if (dToken) getDashData() }, [dToken])
  if (!dashData) return <main className='dashboard-page'><p>Loading dashboard…</p></main>
  const metrics = [{ label: 'Earnings', value: `${currency}${dashData.earnings}`, icon: assets.earning_icon }, { label: 'Appointments', value: dashData.appointments, icon: assets.appointments_icon }, { label: 'Patients', value: dashData.patients, icon: assets.patients_icon }]
  return <main className='dashboard-page'>
    <div className='dashboard-heading'><div><span>DOCTOR OVERVIEW</span><h1>Your care dashboard.</h1><p>A quick look at your patients and visits.</p></div><Link to='/doctor-appointments'>View appointments</Link></div>
    <div className='metric-grid'>{metrics.map(metric => <div className='metric-card' key={metric.label}><span className='metric-icon'><img src={metric.icon} alt='' /></span><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
    <section className='dashboard-table'><div className='dashboard-table-heading'><div><span>RECENT ACTIVITY</span><h2>Latest appointments</h2></div><Link to='/doctor-appointments'>View all ↗</Link></div>
      {dashData.latestAppointments?.length ? dashData.latestAppointments.slice(0, 6).map(item => <div className='booking-row' key={item._id}>
        <img src={item.userData.image} alt='' /><div><strong>{item.userData.name}</strong><span>{slotDateFormat(item.slotDate)} · {item.slotTime}</span></div>
        {item.cancelled ? <span className='status-pill cancelled'>Cancelled</span> : item.isCompleted ? <span className='status-pill completed'>Completed</span> : <div className='dashboard-row-actions'>{!item.confirmed && <button type='button' onClick={() => confirmAppointment(item._id)}>Confirm</button>}{!item.payment && <button type='button' onClick={() => cancelAppointment(item._id)}>Cancel</button>}{item.confirmed && <button type='button' onClick={() => completeAppointment(item._id)}>Complete</button>}</div>}
      </div>) : <p className='dashboard-empty'>Appointments will appear here when patients schedule visits.</p>}
    </section>
  </main>
}

export default DoctorDashboard
