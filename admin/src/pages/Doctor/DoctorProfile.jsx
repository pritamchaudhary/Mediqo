import { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'

const DoctorProfile = () => {
  const { dToken, profileData, getProfileData } = useContext(DoctorContext)
  const { currency, backendUrl } = useContext(AppContext)
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (dToken) getProfileData() }, [dToken])
  const beginEdit = () => setDraft({ fees: profileData.fees, about: profileData.about, available: profileData.available, address: { line1: profileData.address?.line1 || '', line2: profileData.address?.line2 || '' } })

  const save = async event => {
    event.preventDefault()
    setSaving(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/doctor/update-profile`, draft, { headers: { dToken } })
      if (!data.success) { toast.error(data.message); return }
      await getProfileData()
      setDraft(null)
      toast.success('Profile updated')
    } catch (error) { toast.error(error.response?.data?.message || 'Could not update profile') }
    finally { setSaving(false) }
  }

  if (!profileData) return <main className='doctor-profile-page'><p>Loading profile…</p></main>
  return <main className='doctor-profile-page'><div className='admin-list-heading'><div><span>YOUR ACCOUNT</span><h1>Doctor profile</h1><p>Keep your information and availability up to date.</p></div></div><div className='doctor-profile-card'><div className='doctor-profile-photo'><img src={profileData.image} alt={profileData.name} /></div><div className='doctor-profile-content'><h2>{profileData.name}</h2><p className='doctor-profile-specialty'>{profileData.degree} · {profileData.speciality} · {profileData.experience}</p>{draft ? <form onSubmit={save} className='doctor-profile-form'><label>About<textarea rows={5} required value={draft.about} onChange={event => setDraft(previous => ({ ...previous, about: event.target.value }))} /></label><div className='doctor-profile-fields'><label>Consultation fee ({currency})<input type='number' min='1' required value={draft.fees} onChange={event => setDraft(previous => ({ ...previous, fees: event.target.value }))} /></label><label>Address line 1<input required value={draft.address.line1} onChange={event => setDraft(previous => ({ ...previous, address: { ...previous.address, line1: event.target.value } }))} /></label><label>Address line 2<input value={draft.address.line2} onChange={event => setDraft(previous => ({ ...previous, address: { ...previous.address, line2: event.target.value } }))} /></label></div><label className='doctor-availability'><input type='checkbox' checked={draft.available} onChange={event => setDraft(previous => ({ ...previous, available: event.target.checked }))} /> Available for booking</label><div className='doctor-profile-actions'><button type='submit' disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button><button type='button' onClick={() => setDraft(null)}>Cancel</button></div></form> : <div className='doctor-profile-read'><h3>About</h3><p>{profileData.about}</p><dl><div><dt>Consultation fee</dt><dd>{currency}{profileData.fees}</dd></div><div><dt>Address</dt><dd>{[profileData.address?.line1, profileData.address?.line2].filter(Boolean).join(', ') || 'Not added'}</dd></div><div><dt>Availability</dt><dd>{profileData.available ? 'Available' : 'Unavailable'}</dd></div></dl><button type='button' onClick={beginEdit}>Edit profile</button></div>}</div></div></main>
}

export default DoctorProfile
