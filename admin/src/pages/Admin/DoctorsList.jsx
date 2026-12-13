import { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AdminContext } from '../../context/AdminContext'

const DoctorsList = () => {
  const { doctors, changeAvailability, aToken, getAllDoctors } = useContext(AdminContext)
  useEffect(() => { if (aToken) getAllDoctors() }, [aToken])
  return <main className='admin-list-page'><div className='admin-list-heading'><div><span>CARE TEAM</span><h1>Doctors</h1><p>Manage each doctor’s availability.</p></div><Link to='/add-doctor'>+ Add doctor</Link></div>{doctors.length ? <div className='admin-doctor-grid'>{doctors.map(doctor => <article className='admin-doctor-card' key={doctor._id}><div className='admin-doctor-photo'><img src={doctor.image} alt={doctor.name} /></div><div className='admin-doctor-details'><h2>{doctor.name}</h2><p>{doctor.speciality}</p><p>{doctor.degree} · {doctor.experience}</p><p>Fee: ₹{doctor.fees}</p><p>Account: {doctor.email}</p><p className='doctor-record-id'>ID: {doctor._id}</p>{doctor.isTestProfile && <p>Local training account</p>}<label><input type='checkbox' checked={doctor.available} onChange={() => changeAvailability(doctor._id)} /> Available for booking</label></div></article>)}</div> : <div className='dashboard-empty'>No doctors have been added yet. <Link to='/add-doctor'>Add a doctor</Link> to show their profile on the website.</div>}</main>
}

export default DoctorsList
