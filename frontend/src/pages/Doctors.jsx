import { useContext, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { specialityData } from '../assets/assets'
import DoctorCard from '../components/DoctorCard'

const Doctors = () => {
  const { speciality } = useParams()
  const { doctors, currencySymbol, doctorsLoading } = useContext(AppContext)
  const [query, setQuery] = useState('')
  const [availabilityOnly, setAvailabilityOnly] = useState(false)
  const filtered = useMemo(() => doctors.filter(doctor => {
    const matchesSpeciality = !speciality || doctor.speciality === speciality
    const matchesQuery = `${doctor.name} ${doctor.speciality}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesSpeciality && matchesQuery && (!availabilityOnly || doctor.available)
  }), [doctors, speciality, query, availabilityOnly])

  return (
    <main className='directory-page'>
      <div className='directory-intro'><span className='eyebrow'>Find your doctor</span><h1>Care starts with the right person.</h1><p>Search by name or specialty, then choose a doctor and a time that works for you.</p></div>
      <div className='directory-controls'>
        <label className='search-box'><span aria-hidden='true'>⌕</span><span className='sr-only'>Search doctors</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder='Search doctors or specialties' type='search' /></label>
        <label className='availability-filter'><input type='checkbox' checked={availabilityOnly} onChange={event => setAvailabilityOnly(event.target.checked)} /> Available only</label>
      </div>
      <nav className='filter-pills' aria-label='Filter by specialty'><Link className={!speciality ? 'active' : ''} to='/doctors'>All specialties</Link>{specialityData.map(item => <Link className={speciality === item.speciality ? 'active' : ''} key={item.speciality} to={`/doctors/${encodeURIComponent(item.speciality)}`}>{item.speciality}</Link>)}</nav>
      <div className='directory-results'><h2>{speciality || 'All doctors'} <span>({filtered.length})</span></h2>{query && <span>Results for “{query}”</span>}</div>
      {filtered.some(doctor => doctor.demo) && <p className='demo-notice'>Demo profiles show the catalog layout and cannot be booked. Available doctors are added by the Mediqo admin team.</p>}
      {filtered.length ? <div className='doctor-grid'>{filtered.map(doctor => <DoctorCard doctor={doctor} currencySymbol={currencySymbol} key={doctor._id} />)}</div> : <div className='empty-panel'>{doctorsLoading ? 'Loading doctor profiles…' : <>No doctors match these filters. <Link to='/doctors' onClick={() => { setQuery(''); setAvailabilityOnly(false) }}>View all doctors</Link></>}</div>}
    </main>
  )
}

export default Doctors
