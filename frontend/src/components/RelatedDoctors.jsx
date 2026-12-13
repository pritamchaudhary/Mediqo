import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import DoctorCard from './DoctorCard'

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors, currencySymbol } = useContext(AppContext)
  const related = doctors.filter(doctor => doctor.speciality === speciality && doctor._id !== docId).slice(0, 4)
  if (!related.length) return null
  return <section className='content-section related-section'><div className='section-heading'><div><span className='eyebrow'>More options</span><h2>More in {speciality}.</h2></div><Link className='section-link' to={`/doctors/${encodeURIComponent(speciality)}`}>View all <span aria-hidden='true'>↗</span></Link></div><div className='doctor-grid'>{related.map(doctor => <DoctorCard doctor={doctor} currencySymbol={currencySymbol} key={doctor._id} />)}</div></section>
}

export default RelatedDoctors
