import { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const links = [['/', 'Home'], ['/doctors', 'Doctors'], ['/about', 'About'], ['/contact', 'Contact']]

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const { token, setToken, setUserData, userData } = useContext(AppContext)
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
    setUserData(false)
    setShowAccount(false)
    setShowMenu(false)
    navigate('/login')
  }

  return (
    <header className='relative z-30 flex items-center justify-between gap-4 py-5'>
      <Link to='/' aria-label='Mediqo home'><img className='w-36 sm:w-40' src={assets.logo} alt='Mediqo' /></Link>
      <nav aria-label='Main navigation' className='hidden items-center gap-8 md:flex'>
        {links.map(([to, label]) => <NavLink end={to === '/'} key={to} to={to} className={({ isActive }) => `text-sm font-semibold transition hover:text-primary ${isActive ? 'text-primary' : 'text-slate-600'}`}>{label}</NavLink>)}
      </nav>
      <div className='flex items-center gap-3'>
        {token && userData ? <div className='relative'>
          <button type='button' aria-label='Account menu' aria-expanded={showAccount} onClick={() => setShowAccount(!showAccount)} className='flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-3'><img className='h-9 w-9 rounded-full object-cover' src={userData.image || assets.profile_pic} alt='' /><span className='hidden text-sm font-semibold text-slate-700 sm:block'>My account</span><span aria-hidden='true'>⌄</span></button>
          {showAccount && <div className='absolute right-0 top-full z-40 mt-2 flex min-w-48 flex-col rounded-2xl border border-slate-100 bg-white p-2 text-sm shadow-xl'><Link onClick={() => setShowAccount(false)} className='rounded-lg px-3 py-2 hover:bg-slate-50' to='/my-profile'>My profile</Link><Link onClick={() => setShowAccount(false)} className='rounded-lg px-3 py-2 hover:bg-slate-50' to='/my-appointments'>My appointments</Link><button onClick={logout} className='rounded-lg px-3 py-2 text-left hover:bg-slate-50'>Sign out</button></div>}
        </div> : <Link to='/login' className='hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 sm:inline-flex'>Get started</Link>}
        <button type='button' aria-label={showMenu ? 'Close menu' : 'Open menu'} aria-expanded={showMenu} onClick={() => setShowMenu(!showMenu)} className='rounded-lg border border-slate-200 bg-white p-2 md:hidden'><img className='h-6 w-6' src={showMenu ? assets.cross_icon : assets.menu_icon} alt='' /></button>
      </div>
      {showMenu && <nav aria-label='Mobile navigation' className='absolute inset-x-0 top-full z-30 flex flex-col gap-1 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl md:hidden'>{links.map(([to, label]) => <NavLink onClick={() => setShowMenu(false)} key={to} to={to} className='rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50'>{label}</NavLink>)}{!token && <Link onClick={() => setShowMenu(false)} to='/login' className='rounded-lg px-3 py-2 font-semibold text-primary'>Get started</Link>}</nav>}
    </header>
  )
}

export default Navbar
