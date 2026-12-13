import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { specialityData } from '../assets/assets'
import DoctorCard from './DoctorCard'

const TopDoctors = () => {
  const { doctors, currencySymbol, doctorsLoading } = useContext(AppContext)
  const featured = []
  for (let index = 0; featured.length < 8 && index < 5; index++) {
    for (const { speciality } of specialityData) {
      const doctor = doctors.filter(item => item.speciality === speciality)[index]
      if (doctor && featured.length < 8) featured.push(doctor)
    }
  }
  return (
    <section className='content-section featured-section'>
      <div className='section-heading'><div><span className='eyebrow'>The people behind your care</span><h2>Doctors to know.</h2><p>Explore profiles, availability, and fees before you book.</p></div><Link className='section-link' to='/doctors'>Browse all doctors <span aria-hidden='true'>↗</span></Link></div>
      {featured.length ? <div className='doctor-grid'>{featured.map(doctor => <DoctorCard doctor={doctor} currencySymbol={currencySymbol} key={doctor._id} />)}</div> : <div className='empty-panel'>{doctorsLoading ? 'Loading doctor profiles…' : 'Doctor profiles are being prepared. Explore specialties in the meantime.'}</div>}
      {featured.some(doctor => doctor.demo) && <p className='demo-footnote'>Demo profiles are illustrative and cannot accept appointments. Bookable doctors are added by the Mediqo team.</p>}
    </section>
  )
}

export default TopDoctors
