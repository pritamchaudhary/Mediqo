import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const Login = () => {
  const [mode, setMode] = useState('signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { backendUrl, token, setToken } = useContext(AppContext)
  const navigate = useNavigate()

  useEffect(() => { if (token) navigate('/') }, [token, navigate])

  const submit = async event => {
    event.preventDefault()
    setSubmitting(true)
    try {
      const path = mode === 'signup' ? 'register' : 'login'
      const payload = mode === 'signup' ? { name, email, password } : { email, password }
      const { data } = await axios.post(`${backendUrl}/api/user/${path}`, payload)
      if (!data.success) { toast.error(data.message); return }
      localStorage.setItem('token', data.token)
      setToken(data.token)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not sign in. Please try again.')
    } finally { setSubmitting(false) }
  }

  return <main className='auth-page'><div className='auth-panel'><div className='auth-form-wrap'><span className='eyebrow'>Welcome to Mediqo</span><h1>{mode === 'signup' ? 'Your care journey starts here.' : 'Welcome back.'}</h1><p>{mode === 'signup' ? 'Create your account to book visits and manage your care.' : 'Sign in to manage your appointments and profile.'}</p><form onSubmit={submit} className='auth-form'>{mode === 'signup' && <label>Full name<input autoComplete='name' value={name} onChange={event => setName(event.target.value)} required placeholder='Your full name' /></label>}<label>Email address<input type='email' autoComplete='email' value={email} onChange={event => setEmail(event.target.value)} required placeholder='you@example.com' /></label><label>Password<input type='password' autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={mode === 'signup' ? 8 : undefined} value={password} onChange={event => setPassword(event.target.value)} required placeholder='Enter your password' /></label><button className='button button-primary auth-submit' disabled={submitting}>{submitting ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'} <span aria-hidden='true'>↗</span></button></form><p className='auth-switch'>{mode === 'signup' ? 'Already have an account?' : 'New to Mediqo?'} <button type='button' onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>{mode === 'signup' ? 'Sign in' : 'Create an account'}</button></p><Link className='back-link' to='/doctors'>← Back to doctors</Link></div></div><div className='auth-image'><img src={assets.consultation} alt='Doctor and patient talking in a consultation room' /><div><span className='eyebrow'>Care made personal</span><p>Make room for better health, one appointment at a time.</p></div></div></main>
}

export default Login
