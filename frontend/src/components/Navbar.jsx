import { useContext, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const links = [['/', 'Home'], ['/doctors', 'Doctors'], ['/about', 'About'], ['/contact', 'Contact']]

const Chevron = ({ open }) => <svg aria-hidden='true' className={`account-chevron ${open ? 'is-open' : ''}`} viewBox='0 0 20 20' fill='none'><path d='m5 7.5 5 5 5-5' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' /></svg>

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const accountRef = useRef(null)
  const { token, setToken, setUserData, userData } = useContext(AppContext)
  const navigate = useNavigate()

  useEffect(() => {
    const closeOnOutside = event => { if (!accountRef.current?.contains(event.target)) setShowAccount(false) }
    const closeOnEscape = event => { if (event.key === 'Escape') { setShowAccount(false); setShowMenu(false) } }
    document.addEventListener('pointerdown', closeOnOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => { document.removeEventListener('pointerdown', closeOnOutside); document.removeEventListener('keydown', closeOnEscape) }
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
    setUserData(false)
    setShowAccount(false)
    setShowMenu(false)
    navigate('/login')
  }

  return <header className='site-header'>
    <Link to='/' aria-label='Mediqo home'><img className='site-logo' src={assets.logo} alt='Mediqo' /></Link>
    <nav aria-label='Main navigation' className='site-nav'>{links.map(([to, label]) => <NavLink end={to === '/'} key={to} to={to} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}</nav>
    <div className='header-actions'>
      {token && userData ? <div className='account-wrap' ref={accountRef}>
        <button type='button' className='account-trigger' aria-label='Open account menu' aria-controls='account-menu' aria-expanded={showAccount} onClick={() => setShowAccount(open => !open)}><img src={userData.image || assets.profile_pic} alt='' /><span>My account</span><Chevron open={showAccount} /></button>
        {showAccount && <div id='account-menu' className='account-menu'><Link onClick={() => setShowAccount(false)} to='/my-profile'>My profile</Link><Link onClick={() => setShowAccount(false)} to='/my-appointments'>My appointments</Link><button type='button' onClick={logout}>Sign out</button></div>}
      </div> : <Link to='/login' className='header-signin'>Get started</Link>}
      <button type='button' aria-label={showMenu ? 'Close navigation' : 'Open navigation'} aria-expanded={showMenu} className='mobile-menu-trigger' onClick={() => setShowMenu(open => !open)}><img src={showMenu ? assets.cross_icon : assets.menu_icon} alt='' /></button>
    </div>
    {showMenu && <nav aria-label='Mobile navigation' className='mobile-nav'>{links.map(([to, label]) => <NavLink onClick={() => setShowMenu(false)} key={to} to={to}>{label}</NavLink>)}{!token && <Link onClick={() => setShowMenu(false)} to='/login'>Get started</Link>}</nav>}
  </header>
}

export default Navbar
