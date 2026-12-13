import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='mt-16 border-t border-slate-200 py-10'>
      <div className='grid gap-10 text-sm sm:grid-cols-[2fr_1fr_1fr]'>

        <div>
          <img className='mb-5 w-40' src={assets.logo} alt="" />
          <p className='max-w-sm leading-6 text-slate-500'>Find a doctor, choose an appointment, and keep your care on track with Mediqo.</p>
        </div>

        <div>
          <p className='mb-5 text-base font-semibold text-slate-800'>Explore</p>
          <ul className='flex flex-col gap-2 text-slate-500'>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/doctors'>Doctors</Link></li>
            <li><Link to='/about'>About us</Link></li>
          </ul>
        </div>

        <div>
          <p className='mb-5 text-base font-semibold text-slate-800'>Support</p>
          <ul className='flex flex-col gap-2 text-slate-500'>
            <li><Link to='/contact'>Contact us</Link></li>
            <li><Link to='/my-appointments'>My appointments</Link></li>
          </ul>
        </div>

      </div>

      <div>
        <hr />
        <p className='py-5 text-center text-sm text-slate-500'>© {new Date().getFullYear()} Mediqo. All rights reserved. Portfolio demonstration profiles are fictional.</p>
      </div>

    </footer>
  )
}

export default Footer
