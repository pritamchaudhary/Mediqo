import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-2xl text-slate-800'>How can we help?</p>
          <p className='max-w-sm leading-6 text-slate-500'>For questions about Mediqo or your account, email our team. For an existing booking, include your appointment date so we can help you faster.</p>
          <a href='mailto:pritamchaudhary@gmail.com' className='rounded-full bg-primary px-7 py-3 font-semibold text-white'>Email the team</a>
        </div>
      </div>

    </div>
  )
}

export default Contact
