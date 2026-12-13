import { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)
  useEffect(() => { if (aToken) getDashData() }, [aToken])
  if (!dashData) return <main className='dashboard-page'><p>Loading dashboard…</p></main>

  const metrics = [
    { label: 'Doctors', value: dashData.doctors, icon: assets.doctor_icon, link: '/doctor-list' },
    { label: 'Appointments', value: dashData.appointments, icon: assets.appointments_icon, link: '/all-appointments' },
    { label: 'Patients', value: dashData.patients, icon: assets.patients_icon },
  ]

  return <main className='dashboard-page'><div className='dashboard-heading'><div><span>ADMIN OVERVIEW</span><h1>Good to see you.</h1><p>Here’s what’s happening across Mediqo.</p></div><Link to='/add-doctor'>+ Add doctor</Link></div><div className='metric-grid'>{metrics.map(metric => <div className='metric-card' key={metric.label}><span className='metric-icon'><img src={metric.icon} alt='' /></span><strong>{metric.value}</strong><span>{metric.label}</span>{metric.link && <Link to={metric.link} aria-label={`View ${metric.label}`}>↗</Link>}</div>)}</div><section className='dashboard-table'><div className='dashboard-table-heading'><div><span>RECENT ACTIVITY</span><h2>Latest bookings</h2></div><Link to='/all-appointments'>View all ↗</Link></div>{dashData.latestAppointments?.length ? dashData.latestAppointments.slice(0, 6).map(item => <div className='booking-row' key={item._id}><img src={item.docData.image} alt='' /><div><strong>{item.docData.name}</strong><span>{slotDateFormat(item.slotDate)} · {item.slotTime}</span></div>{item.cancelled ? <span className='status-pill cancelled'>Cancelled</span> : item.isCompleted ? <span className='status-pill completed'>Completed</span> : item.payment ? <span className='status-pill upcoming'>Paid</span> : <button type='button' onClick={() => cancelAppointment(item._id)} aria-label={`Cancel appointment with ${item.docData.name}`} className='cancel-booking'>Cancel</button>}</div>) : <p className='dashboard-empty'>Bookings will appear here when patients schedule visits.</p>}</section></main>
}

export default Dashboard
