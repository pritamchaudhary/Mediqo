import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Banner = () => (
  <section className='cta-section'>
    <div className='cta-copy'><span className='eyebrow'>A simpler way to get care</span><h2>Ready to take the next step?</h2><p>Find a specialist, pick a convenient time, and make room for what matters most: feeling better.</p><Link className='button button-light' to='/doctors'>Explore doctors <span aria-hidden='true'>↗</span></Link></div>
    <div className='cta-art'><span className='cta-art-circle' /><img src={assets.appointment_img} alt='Healthcare professional' loading='lazy' /></div>
  </section>
)

export default Banner
