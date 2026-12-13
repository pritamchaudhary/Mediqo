import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const specialties = ['General physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist']

const AddDoctor = () => {
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [experience, setExperience] = useState('1 Year')
  const [fees, setFees] = useState('')
  const [about, setAbout] = useState('')
  const [speciality, setSpeciality] = useState(specialties[0])
  const [degree, setDegree] = useState('')
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [address1, setAddress1] = useState('')
  const [address2, setAddress2] = useState('')
  const [saving, setSaving] = useState(false)
  const { backendUrl } = useContext(AppContext)
  const { aToken, getAllDoctors } = useContext(AdminContext)
  const navigate = useNavigate()

  useEffect(() => {
    if (!photo) { setPreview(''); return }
    const url = URL.createObjectURL(photo)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [photo])

  const submit = async event => {
    event.preventDefault()
    if (!photo) { toast.error('Choose a doctor photo'); return }
    setSaving(true)
    try {
      const form = new FormData()
      form.append('image', photo)
      form.append('name', name.trim())
      form.append('email', email.trim())
      form.append('password', password)
      form.append('experience', experience)
      form.append('fees', Number(fees))
      form.append('about', about.trim())
      form.append('speciality', speciality)
      form.append('degree', degree.trim())
      form.append('registrationNumber', registrationNumber.trim())
      form.append('address', JSON.stringify({ line1: address1.trim(), line2: address2.trim() }))
      const { data } = await axios.post(`${backendUrl}/api/admin/add-doctor`, form, { headers: { aToken } })
      if (!data.success) { toast.error(data.message); return }
      toast.success('Doctor added')
      await getAllDoctors()
      navigate('/doctor-list')
    } catch (error) { toast.error(error.response?.data?.message || 'Could not add doctor') }
    finally { setSaving(false) }
  }

  return <main className='add-doctor-page'><div className='admin-list-heading'><div><span>CARE TEAM</span><h1>Add a doctor</h1><p>Create a profile patients can find and book.</p></div></div><form className='add-doctor-form' onSubmit={submit}><div className='add-doctor-photo'><img src={preview || assets.upload_area} alt={preview ? 'Selected doctor portrait' : ''} /><div><label htmlFor='doctor-photo'>Upload a portrait</label><p>Choose a clear, professional photo of this doctor.</p><input id='doctor-photo' type='file' accept='image/*' onChange={event => setPhoto(event.target.files?.[0] || null)} /></div></div><div className='add-doctor-fields'><label>Full name<input value={name} onChange={event => setName(event.target.value)} placeholder='Doctor’s name' required /></label><label>Email address<input type='email' value={email} onChange={event => setEmail(event.target.value)} placeholder='doctor@example.com' required /></label><label>Password<input type='password' value={password} onChange={event => setPassword(event.target.value)} minLength={8} autoComplete='new-password' required /></label><label>Specialty<select value={speciality} onChange={event => setSpeciality(event.target.value)}>{specialties.map(item => <option key={item}>{item}</option>)}</select></label><label>Degree<input value={degree} onChange={event => setDegree(event.target.value)} placeholder='e.g. MBBS' required /></label><label>Professional registration number<input value={registrationNumber} onChange={event => setRegistrationNumber(event.target.value)} required /></label><label>Experience<select value={experience} onChange={event => setExperience(event.target.value)}>{Array.from({ length: 20 }, (_, index) => <option value={`${index + 1} ${index === 0 ? 'Year' : 'Years'}`} key={index}>{index + 1} {index === 0 ? 'Year' : 'Years'}</option>)}</select></label><label>Consultation fee<input type='number' min='1' value={fees} onChange={event => setFees(event.target.value)} required /></label><label>Address line 1<input value={address1} onChange={event => setAddress1(event.target.value)} required /></label><label>Address line 2<input value={address2} onChange={event => setAddress2(event.target.value)} /></label><label className='full-width'>About the doctor<textarea value={about} onChange={event => setAbout(event.target.value)} rows={5} placeholder='Describe their experience and approach to care' required /></label></div><div className='add-doctor-actions'><button type='submit' disabled={saving}>{saving ? 'Adding doctor…' : 'Add doctor'}</button></div></form></main>
}

export default AddDoctor
