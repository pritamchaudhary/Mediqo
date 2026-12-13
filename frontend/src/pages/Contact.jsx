import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Contact = () => (
  <main className='inner-page'>
    <div className='page-intro'><span className='eyebrow'>Get in touch</span><h1>We’re here to help.</h1><p>Have a question about Mediqo or your account? Reach out and we’ll point you in the right direction.</p></div>
    <section className='contact-layout'><div className='contact-photo'><img src={assets.consultation} alt='Doctor speaking with a patient' /></div><div className='contact-card'><span className='eyebrow'>Contact our team</span><h2>How can we help?</h2><p>For questions about Mediqo or your account, email our team. For an existing booking, include your appointment date so we can help you faster.</p><a className='button button-primary' href='mailto:pritamchaudhary@gmail.com'>Email the team <span aria-hidden='true'>↗</span></a><div className='contact-divider' /><h3>Looking for an appointment?</h3><p>Browse available doctors and choose a time that suits you.</p><Link className='section-link' to='/doctors'>Find a doctor <span aria-hidden='true'>↗</span></Link></div></section>
  </main>
)

export default Contact
