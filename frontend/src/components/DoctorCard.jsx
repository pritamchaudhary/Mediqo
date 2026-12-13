import { Link } from 'react-router-dom'

const DoctorCard = ({ doctor, currencySymbol }) => (
  <Link className='doctor-card' to={`/appointment/${doctor._id}`}>
    <div className='doctor-card-image'><img src={doctor.image} alt={doctor.name} loading='lazy' /></div>
    <div className='doctor-card-body'>
      <span className={`availability ${doctor.available ? 'is-available' : ''}`}><span className='availability-dot' />{doctor.demo ? 'Demo profile' : doctor.available ? 'Available for booking' : 'Currently unavailable'}</span>
      <h3>{doctor.name}</h3>
      <p>{doctor.speciality}</p>
      <div className='doctor-card-footer'><span>{doctor.demo ? 'Illustrative profile' : 'Consultation'} <strong>{doctor.demo ? 'Preview details' : `${currencySymbol}${doctor.fees}`}</strong></span><span className='doctor-card-arrow' aria-hidden='true'>↗</span></div>
    </div>
  </Link>
)

export default DoctorCard
