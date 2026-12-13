import { useContext, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import RelatedDoctors from '../components/RelatedDoctors'
import { bookingTimezone, getAvailableDays } from '../utils/bookingTime'

const Appointment = () => {
  const { docId } = useParams()
  const navigate = useNavigate()
  const { doctors, doctorsLoading, currencySymbol, backendUrl, token, getDoctosData } = useContext(AppContext)
  const doctor = doctors.find(item => item._id === docId)
  const [selectedDay, setSelectedDay] = useState(0)
  const [selectedTime, setSelectedTime] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const days = useMemo(() => getAvailableDays(doctor), [doctor])

  const bookAppointment = async () => {
    if (doctor?.demo) return
    if (!token) { toast.warning('Sign in to book an appointment'); navigate('/login'); return }
    const selected = days[selectedDay]
    if (!selected || !selectedTime || !selected.times.includes(selectedTime)) { toast.warning('Choose an available date and time'); return }
    setSubmitting(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/book-appointment`, { docId, slotDate: selected.key, slotTime: selectedTime }, { headers: { token } })
      if (!data.success) { toast.error(data.message); await getDoctosData(); return }
      toast.success('Appointment booked')
      await getDoctosData()
      navigate('/my-appointments')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not book this appointment')
    } finally { setSubmitting(false) }
  }

  if (doctorsLoading) return <div className='empty-panel my-16'>Loading doctor profile…</div>
  if (!doctor) return <div className='empty-panel my-16'>This doctor profile is unavailable. <Link to='/doctors'>Browse doctors</Link></div>
  if (doctor.demo) return <main className='appointment-page'><Link className='back-link' to='/doctors'>← All doctors</Link><section className='profile-card demo-profile'><div className='profile-image'><img src={doctor.image} alt='' /></div><div className='profile-copy'><span className='availability'><span className='availability-dot' />Demo profile</span><h1>{doctor.name}</h1><p className='profile-specialty'>{doctor.speciality}</p><div className='profile-rule' /><p className='profile-about'>{doctor.about}</p><p className='demo-notice'>This profile is illustrative. It does not represent a verified doctor and cannot accept appointments.</p><Link className='button button-primary' to='/doctors'>Browse available doctors ↗</Link></div></section><RelatedDoctors speciality={doctor.speciality} docId={docId} /></main>

  return <main className='appointment-page'>
    <Link className='back-link' to='/doctors'>← All doctors</Link>
    <div className='appointment-layout'>
      <div className='appointment-main'>
        <section className='profile-card'><div className='profile-image'><img src={doctor.image} alt={doctor.name} /></div><div className='profile-copy'><span className={`availability ${doctor.available ? 'is-available' : ''}`}><span className='availability-dot' />{doctor.available ? 'Available for booking' : 'Currently unavailable'}</span><h1>{doctor.name}</h1><p className='profile-specialty'>{doctor.speciality}</p><div className='profile-meta'><span>{doctor.degree}</span><span>{doctor.experience} experience</span></div><div className='profile-rule' /><h2>About this doctor</h2><p className='profile-about'>{doctor.about}</p></div></section>
        <section className='booking-card'><span className='eyebrow'>Make an appointment</span><h2>Choose a date and time</h2><p>Select an open slot that works for you. Times shown in {bookingTimezone}.</p><div className='day-list'>{days.map((day, index) => <button type='button' key={day.key} disabled={!day.times.length || !doctor.available} onClick={() => { setSelectedDay(index); setSelectedTime('') }} className={`day-button ${selectedDay === index ? 'selected' : ''}`}><span>{day.date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })}</span><strong>{day.date.getUTCDate()}</strong><span>{day.date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })}</span></button>)}</div>{days[selectedDay]?.times.length ? <div className='time-list'>{days[selectedDay].times.map(time => <button type='button' className={`time-button ${selectedTime === time ? 'selected' : ''}`} onClick={() => setSelectedTime(time)} key={time}>{time}</button>)}</div> : <p className='no-slots'>No slots are available on this day. Please choose another date.</p>}</section>
      </div>
      <aside className='booking-summary'><span className='eyebrow'>Your visit</span><h2>Appointment summary</h2><div className='summary-doctor'><img src={doctor.image} alt='' /><div><strong>{doctor.name}</strong><span>{doctor.speciality}</span></div></div><div className='summary-row'><span>Consultation fee</span><strong>{currencySymbol}{doctor.fees}</strong></div><div className='summary-row'><span>Selected time</span><strong>{selectedTime ? `${days[selectedDay]?.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}, ${selectedTime}` : 'Choose a slot'}</strong></div><button className='button button-primary summary-button' disabled={!doctor.available || !selectedTime || submitting} onClick={bookAppointment}>{submitting ? 'Booking…' : 'Confirm appointment'} <span aria-hidden='true'>↗</span></button><p className='summary-note'>Times shown in {bookingTimezone}. You can review your booking in My appointments.</p></aside>
    </div>
    <RelatedDoctors speciality={doctor.speciality} docId={docId} />
  </main>
}

export default Appointment
