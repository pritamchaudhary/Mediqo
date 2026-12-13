import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const values = [
  { number: '01', title: 'Find the right fit', description: 'Browse doctors by specialty and learn about their experience before choosing.' },
  { number: '02', title: 'Book with clarity', description: 'See open appointment times and fees before you confirm your visit.' },
  { number: '03', title: 'Stay organized', description: 'Keep upcoming appointments and your profile together in one place.' },
]

const About = () => (
  <main className='inner-page'>
    <div className='page-intro'><span className='eyebrow'>About Mediqo</span><h1>Healthcare should feel more human.</h1><p>We make it easier to find care and manage the moments that matter to your health.</p></div>
    <section className='about-story'><div className='about-photo'><img src={assets.consultation} alt='Doctor listening to a patient during a consultation' /></div><div className='about-copy'><span className='eyebrow'>Why we exist</span><h2>Less time arranging care. More time getting it.</h2><p>Mediqo brings doctor discovery, appointment booking, and visit management into one clear experience. Patients can explore their options at their own pace, while doctors and administrators have the tools to keep schedules moving.</p><p>Every step is designed to make an important decision feel a little easier.</p><Link className='button button-primary' to='/doctors'>Explore doctors <span aria-hidden='true'>↗</span></Link></div></section>
    <section className='content-section'><div className='section-heading'><div><span className='eyebrow'>How Mediqo helps</span><h2>Simple, from search to visit.</h2></div></div><div className='value-grid'>{values.map(value => <article className='value-card' key={value.number}><span>{value.number}</span><h3>{value.title}</h3><p>{value.description}</p></article>)}</div></section>
  </main>
)

export default About
