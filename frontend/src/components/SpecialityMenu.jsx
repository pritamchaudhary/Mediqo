import { Link } from 'react-router-dom'
import { specialityData, specialityPortraits } from '../assets/assets'

const SpecialityMenu = () => (
  <section id='speciality' className='content-section'>
    <div className='section-heading'>
      <div><span className='eyebrow'>Explore care</span><h2>Care for every chapter of life.</h2><p>Start with a specialty and discover doctors who match your needs.</p></div>
      <Link className='section-link' to='/doctors'>See all doctors <span aria-hidden='true'>↗</span></Link>
    </div>
    <div className='speciality-grid'>
      {specialityData.map((item, index) => (
        <Link className='speciality-tile' to={`/doctors/${encodeURIComponent(item.speciality)}`} key={item.speciality}>
          <span className='speciality-portrait'><img src={specialityPortraits[index]} alt='' loading='lazy' /></span>
          <span className='speciality-copy'><strong>{item.speciality}</strong><span>Explore care <span aria-hidden='true'>↗</span></span></span>
        </Link>
      ))}
    </div>
  </section>
)

export default SpecialityMenu
