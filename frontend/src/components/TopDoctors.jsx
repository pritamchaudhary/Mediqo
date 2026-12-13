import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
  const { doctors, currencySymbol } = useContext(AppContext)
  return (
    <section className='pb-20'>
      <div className='mb-9 flex flex-wrap items-end justify-between gap-4'><div><span className='section-kicker'>Meet your care team</span><h2 className='section-title'>Doctors here for you</h2><p className='mt-3 text-slate-500'>Explore profiles, availability and appointment fees.</p></div><Link to='/doctors' className='font-semibold text-primary hover:underline'>Explore all doctors →</Link></div>
      {doctors.length ? <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {doctors.slice(0, 8).map(item => (
          <Link to={`/appointment/${item._id}`} className='group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl' key={item._id}>
            <div className='h-56 overflow-hidden bg-[#edf5f8]'><img className='h-full w-full object-contain object-bottom transition duration-300 group-hover:scale-105' src={item.image} alt={item.name} /></div>
            <div className='p-5'><span className={`inline-flex items-center gap-2 text-xs font-semibold ${item.available ? 'text-emerald-700' : 'text-slate-500'}`}><span className={`h-2 w-2 rounded-full ${item.available ? 'bg-emerald-500' : 'bg-slate-400'}`} />{item.available ? 'Available' : 'Unavailable'}</span><h3 className='mt-3 text-lg font-semibold text-slate-900'>{item.name}</h3><p className='mt-1 text-sm text-slate-500'>{item.speciality}</p><div className='mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm'><span className='text-slate-500'>Consultation</span><span className='font-semibold text-primary'>{currencySymbol}{item.fees}</span></div></div>
          </Link>
        ))}
      </div> : <div className='rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500'>Doctor profiles will appear here when available.</div>}
    </section>
  )
}

export default TopDoctors
