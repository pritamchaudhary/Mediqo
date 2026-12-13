import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import DoctorCard from './DoctorCard'

const TopDoctors = () => {
  const { doctors, currencySymbol, doctorsLoading } = useContext(AppContext)
  return (
    <section className='content-section featured-section'>
      <div className='section-heading'><div><span className='eyebrow'>The people behind your care</span><h2>Doctors to know.</h2><p>Explore profiles, availability, and fees before you book.</p></div><Link className='section-link' to='/doctors'>Browse all doctors <span aria-hidden='true'>↗</span></Link></div>
      {doctors.length ? <div className='doctor-grid'>{doctors.slice(0, 8).map(doctor => <DoctorCard doctor={doctor} currencySymbol={currencySymbol} key={doctor._id} />)}</div> : <div className='empty-panel'>{doctorsLoading ? 'Loading doctor profiles…' : 'Doctor profiles are being prepared. Explore specialties in the meantime.'}</div>}
    </section>
  )
}

export default TopDoctors
