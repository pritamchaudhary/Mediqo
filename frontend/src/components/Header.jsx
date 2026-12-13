import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Header = () => (
  <section className='hero-section' aria-labelledby='home-heading'>
    <img className='hero-photo' src={assets.careTeam} alt='Three healthcare professionals in a bright clinic' fetchPriority='high' />
    <div className='hero-shade' aria-hidden='true' />
    <div className='hero-content'>
      <span className='eyebrow'><span className='eyebrow-dot' /> Your health, made easier</span>
      <h1 id='home-heading'>Great care begins with the <em>right connection.</em></h1>
      <p>Meet the right doctor for your needs, book a time that fits your day, and keep every appointment in one simple place.</p>
      <div className='hero-actions'>
        <Link to='/doctors' className='button button-primary'>Find a doctor <span aria-hidden='true'>↗</span></Link>
        <a href='#speciality' className='button button-text'>Explore specialties <span aria-hidden='true'>→</span></a>
      </div>
      <div className='hero-note'><span className='hero-note-icon' aria-hidden='true'>✦</span><span>Care that fits around your life</span></div>
    </div>
  </section>
)

export default Header
