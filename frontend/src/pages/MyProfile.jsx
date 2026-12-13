import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const MyProfile = () => {
  const { token, backendUrl, userData, loadUserProfileData } = useContext(AppContext)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(null)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!image) { setPreview(''); return }
    const url = URL.createObjectURL(image)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [image])

  const beginEdit = () => { setDraft({ name: userData.name || '', phone: userData.phone || '', address: { line1: userData.address?.line1 || '', line2: userData.address?.line2 || '' }, dob: userData.dob || '', gender: userData.gender || 'Not Selected' }); setEditing(true) }
  const cancelEdit = () => { setEditing(false); setImage(null); setDraft(null) }
  const updateDraft = (field, value) => setDraft(previous => ({ ...previous, [field]: value }))

  const save = async event => {
    event.preventDefault()
    setSaving(true)
    try {
      const form = new FormData()
      form.append('name', draft.name)
      form.append('phone', draft.phone)
      form.append('address', JSON.stringify(draft.address))
      form.append('gender', draft.gender)
      form.append('dob', draft.dob)
      if (image) form.append('image', image)
      const { data } = await axios.post(`${backendUrl}/api/user/update-profile`, form, { headers: { token } })
      if (!data.success) { toast.error(data.message); return }
      await loadUserProfileData()
      toast.success('Profile updated')
      cancelEdit()
    } catch (error) { toast.error(error.response?.data?.message || 'Could not update profile') }
    finally { setSaving(false) }
  }

  if (!token) return <div className='empty-panel my-16'>Sign in to see your profile. <Link to='/login'>Sign in</Link></div>
  if (!userData) return <div className='empty-panel my-16'>Loading your profile…</div>

  return <main className='profile-page'><div className='page-intro'><span className='eyebrow'>Your account</span><h1>My profile</h1><p>Keep your details up to date for a smoother booking experience.</p></div><div className='profile-settings-card'><div className='profile-settings-header'><div className='profile-avatar'><img src={preview || userData.image || assets.profile_pic} alt={userData.name} /></div><div><h2>{userData.name}</h2><p>{userData.email}</p></div>{!editing && <button type='button' className='button button-primary profile-edit' onClick={beginEdit}>Edit profile</button>}</div>{editing ? <form className='profile-form' onSubmit={save}><div className='profile-form-grid'><label>Full name<input required value={draft.name} onChange={event => updateDraft('name', event.target.value)} /></label><label>Phone number<input required value={draft.phone} onChange={event => updateDraft('phone', event.target.value)} /></label><label>Address line 1<input value={draft.address.line1} onChange={event => updateDraft('address', { ...draft.address, line1: event.target.value })} /></label><label>Address line 2<input value={draft.address.line2} onChange={event => updateDraft('address', { ...draft.address, line2: event.target.value })} /></label><label>Date of birth<input required type='date' value={draft.dob} onChange={event => updateDraft('dob', event.target.value)} /></label><label>Gender<select value={draft.gender} onChange={event => updateDraft('gender', event.target.value)}><option value='Not Selected'>Prefer not to say</option><option value='Female'>Female</option><option value='Male'>Male</option></select></label><label className='profile-image-input'>Profile photo<input type='file' accept='image/*' onChange={event => setImage(event.target.files?.[0] || null)} /></label></div><div className='profile-form-actions'><button className='button button-primary' disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button><button type='button' className='button button-text' onClick={cancelEdit}>Cancel</button></div></form> : <div className='profile-info-grid'><div><span>Phone number</span><strong>{userData.phone || 'Not added'}</strong></div><div><span>Date of birth</span><strong>{userData.dob || 'Not added'}</strong></div><div><span>Gender</span><strong>{userData.gender || 'Not added'}</strong></div><div><span>Address</span><strong>{[userData.address?.line1, userData.address?.line2].filter(Boolean).join(', ') || 'Not added'}</strong></div></div>}</div></main>
}

export default MyProfile
