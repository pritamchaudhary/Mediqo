import axios from 'axios'
import { useContext, useState } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'

const Login = () => {

  const [state, setState] = useState('Admin')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const { setDToken } = useContext(DoctorContext)
  const { setAToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
    if (state === 'Admin') {

      const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
      if (data.success) {
        setAToken(data.token)
        localStorage.setItem('aToken', data.token)
      } else {
        toast.error(data.message)
      }

    } else {

      const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
      if (data.success) {
        setDToken(data.token)
        localStorage.setItem('dToken', data.token)
      } else {
        toast.error(data.message)
      }

    }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to sign in. Please try again.')
    }

  }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center bg-gradient-to-br from-[#eaf8f5] via-white to-[#e8f2fa] px-4'>
      <div className='m-auto flex w-full max-w-md flex-col items-start gap-4 rounded-3xl border border-white bg-white p-8 text-sm text-slate-600 shadow-xl shadow-slate-200/70 sm:p-10'>
        <span className='rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary'>Mediqo workspace</span>
        <p className='text-3xl font-semibold text-slate-900'>{state} sign in</p>
        <p className='mb-2 text-slate-500'>Manage appointments and patient care in one place.</p>
        <div className='w-full '>
          <label htmlFor='email'>Email</label>
          <input id='email' onChange={(e) => setEmail(e.target.value)} value={email} className='mt-1 w-full rounded-xl border border-slate-200 p-3' type="email" autoComplete='username' required />
        </div>
        <div className='w-full '>
          <label htmlFor='password'>Password</label>
          <input id='password' onChange={(e) => setPassword(e.target.value)} value={password} className='mt-1 w-full rounded-xl border border-slate-200 p-3' type="password" autoComplete='current-password' required />
        </div>
        <button className='w-full rounded-xl bg-primary py-3 text-base font-semibold text-white transition hover:brightness-110'>Sign in</button>
        {
          state === 'Admin'
            ? <p>Doctor account? <button type='button' onClick={() => setState('Doctor')} className='font-semibold text-primary underline'>Sign in here</button></p>
            : <p>Admin account? <button type='button' onClick={() => setState('Admin')} className='font-semibold text-primary underline'>Sign in here</button></p>
        }
      </div>
    </form>
  )
}

export default Login
