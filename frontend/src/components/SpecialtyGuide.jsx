import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../context/AppContext'

const SpecialtyGuide = () => {
  const { backendUrl } = useContext(AppContext)
  const [question, setQuestion] = useState('')
  const [speciality, setSpeciality] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async event => {
    event.preventDefault()
    setError('')
    setSpeciality('')
    setLoading(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/ai/specialty-guide`, { question: question.trim() })
      if (!data.success) throw new Error(data.message)
      setSpeciality(data.speciality)
    } catch (failure) {
      setError(failure.response?.data?.message || failure.message || 'The guide is unavailable right now')
    } finally {
      setLoading(false)
    }
  }

  return <section className='specialty-guide' aria-labelledby='guide-title'>
    <div><span className='eyebrow'>A little help finding care</span><h2 id='guide-title'>Which specialty fits your visit?</h2><p>Describe the kind of appointment you want in a few words. Our AI guide suggests a directory category; it does not provide medical advice. For an emergency, seek urgent care.</p><p className='guide-privacy'>Please do not include names, contact details, medical records, or other private information. Your question is sent to Nvidia to generate the suggestion.</p></div>
    <form onSubmit={submit}><label htmlFor='guide-question'>What are you looking for?</label><div className='guide-form-row'><input id='guide-question' value={question} onChange={event => setQuestion(event.target.value)} minLength={3} maxLength={300} required placeholder='For example: a routine skin consultation' /><button className='button button-primary' disabled={loading} type='submit'>{loading ? 'Finding…' : 'Find a specialty'}</button></div>{error && <p role='alert' className='guide-error'>{error}</p>}{speciality && <p className='guide-result' role='status'>You could start with <strong>{speciality}</strong>. <Link to={`/doctors/${encodeURIComponent(speciality)}`}>Browse doctors ↗</Link></p>}</form>
  </section>
}

export default SpecialtyGuide
