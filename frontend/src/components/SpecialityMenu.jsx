import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => (
  <section id='speciality' className='py-20'>
    <div className='mb-9 flex flex-wrap items-end justify-between gap-4'><div><span className='section-kicker'>Explore care</span><h2 className='section-title'>Find your specialist</h2><p className='mt-3 text-slate-500'>The care you need starts with the right expert.</p></div><Link to='/doctors' className='font-semibold text-primary hover:underline'>View all doctors →</Link></div>
    <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6'>
      {specialityData.map(item => (
        <Link to={`/doctors/${encodeURIComponent(item.speciality)}`} className='group flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white px-3 py-7 text-center shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg' key={item.speciality}>
          <span className='flex h-20 w-20 items-center justify-center rounded-2xl bg-[#eaf6f4] transition group-hover:bg-[#d9f0ec]'><img className='h-14 w-14 object-contain' src={item.image} alt='' /></span><span className='text-sm font-semibold text-slate-700'>{item.speciality}</span>
        </Link>
      ))}
    </div>
  </section>
)

export default SpecialityMenu
