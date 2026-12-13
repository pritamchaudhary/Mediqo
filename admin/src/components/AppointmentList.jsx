const AppointmentList = ({ appointments, slotDateFormat, calculateAge, currency, onCancel, onConfirm, onComplete, showDoctor = false }) => {
  if (!appointments.length) return <div className='admin-empty'>No appointments to show yet.</div>
  return <div className='admin-appointment-list'>{appointments.map(item => {
    const status = item.cancelled ? 'Cancelled' : item.isCompleted ? 'Completed' : item.confirmed ? 'Confirmed' : 'Awaiting confirmation'
    return <article className='admin-appointment-card' key={item._id}>
      <div className='admin-appointment-patient'><img src={item.userData.image} alt='' /><div><h2>{item.userData.name}</h2><p>{calculateAge(item.userData.dob) === '—' ? 'Age not provided' : `Age ${calculateAge(item.userData.dob)}`}</p></div><span className={`status-pill ${item.cancelled ? 'cancelled' : item.isCompleted ? 'completed' : item.confirmed ? 'confirmed' : 'upcoming'}`}>{status}</span></div>
      <div className='admin-appointment-meta'><div><span>Date and time</span><strong>{slotDateFormat(item.slotDate)} · {item.slotTime}</strong></div>{showDoctor && <div><span>Doctor</span><strong>{item.docData.name}</strong></div>}<div><span>Fee</span><strong>{currency}{item.amount}</strong></div><div><span>Payment</span><strong>{item.payment ? 'Paid online' : 'Not paid online'}</strong></div></div>
      {!item.cancelled && !item.isCompleted && <div className='admin-appointment-actions'>{onConfirm && !item.confirmed && <button type='button' onClick={() => onConfirm(item._id)}>Confirm booking</button>}{item.payment ? <span>Paid appointment: handle cancellation and refund manually.</span> : <button type='button' onClick={() => onCancel(item._id)}>Cancel appointment</button>}{onComplete && item.confirmed && <button type='button' onClick={() => onComplete(item._id)}>Mark completed</button>}</div>}
    </article>
  })}</div>
}

export default AppointmentList
