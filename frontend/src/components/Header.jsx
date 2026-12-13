import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Header = () => (
  <section className='hero-shell relative overflow-hidden rounded-[2rem] px-6 pt-12 sm:px-12 lg:px-16 lg:pt-16'>
    <div className='absolute -right-20 -top-28 h-80 w-80 rounded-full bg-white/10 blur-2xl' aria-hidden='true' />
    <div className='relative z-10 grid items-end gap-8 lg:grid-cols-2'>
      <div className='pb-12 lg:pb-20'>
        <span className='inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white'><span className='h-2 w-2 rounded-full bg-emerald-300' /> Care, made simple</span>
        <h1 className='mt-7 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.7rem]'>The right doctor. A healthier you.</h1>
        <p className='mt-6 max-w-lg text-base leading-7 text-blue-50'>Find a specialist you can trust, choose a time that works for you, and manage your care in one place.</p>
        <div className='mt-8 flex flex-wrap items-center gap-4'>
          <Link to='/doctors' className='inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-[#154569] shadow-lg shadow-[#102a51]/20 transition hover:-translate-y-0.5 hover:shadow-xl'>Find a doctor <span aria-hidden='true'>→</span></Link>
          <a href='#speciality' className='rounded-full px-4 py-3 font-medium text-white underline decoration-white/50 underline-offset-4 hover:decoration-white'>Browse specialities</a>
        </div>
        <div className='mt-10 flex items-center gap-3 border-t border-white/20 pt-6 text-sm text-blue-50'><img className='w-24' src={assets.group_profiles} alt='' /><span>Easy booking for every stage of care</span></div>
      </div>
      <div className='relative mx-auto w-full max-w-lg self-end'><div className='absolute inset-x-8 bottom-0 h-5/6 rounded-t-full bg-white/15' aria-hidden='true' /><img className='relative z-10 w-full object-contain' src={assets.header_img} alt='Healthcare professionals ready to help' /></div>
    </div>
  </section>
)

export default Header
