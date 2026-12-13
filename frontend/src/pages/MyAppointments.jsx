import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import { bookingTimezone } from '../utils/bookingTime'

const MyAppointments = () => {

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const [payment, setPayment] = useState('')
    const [paymentLoading, setPaymentLoading] = useState('')
    const [paymentMethods, setPaymentMethods] = useState({ razorpay: false, stripe: false })

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Function to format the date eg. ( 20_01_2000 => 20 Jan 2000 )
    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1]) - 1] + " " + dateArray[2]
    }

    // Getting User Appointments Data Using API
    const getUserAppointments = async () => {
        try {
            setLoading(true)

            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            if (data.success) setAppointments(data.appointments.reverse())
            else toast.error(data.message)

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    // Function to cancel appointment Using API
    const cancelAppointment = async (appointmentId) => {

        try {

            const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                getUserAppointments()
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    const initPay = (order, keyId) => {
        const options = {
            key: keyId,
            amount: order.amount,
            currency: order.currency,
            name: 'Appointment Payment',
            description: "Appointment Payment",
            order_id: order.id,
            receipt: order.receipt,
            handler: async (response) => {
                try {
                    const { data } = await axios.post(backendUrl + "/api/user/verifyRazorpay", response, { headers: { token } });
                    if (data.success) {
                        toast.success('Payment confirmed')
                        navigate('/my-appointments')
                        getUserAppointments()
                    } else toast.error(data.message || 'Payment could not be verified')
                } catch (error) {
                    console.log(error)
                    toast.error(error.message)
                }
            }
        };
        if (!window.Razorpay) return toast.error('Payment checkout is unavailable. Please try again later.')
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    // Function to make payment using razorpay
    const appointmentRazorpay = async (appointmentId) => {
        if (paymentLoading) return
        setPaymentLoading(appointmentId)
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })
            if (data.success) {
                initPay(data.order, data.keyId)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setPaymentLoading('')
        }
    }

    // Function to make payment using stripe
    const appointmentStripe = async (appointmentId) => {
        if (paymentLoading) return
        setPaymentLoading(appointmentId)
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-stripe', { appointmentId }, { headers: { token } })
            if (data.success) {
                const { session_url } = data
                window.location.replace(session_url)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setPaymentLoading('')
        }
    }



    useEffect(() => {
        if (token) {
            getUserAppointments()
        }
    }, [token])

    useEffect(() => {
        axios.get(backendUrl + '/api/user/payment-methods').then(({ data }) => {
            if (data.success) setPaymentMethods(data.methods)
        }).catch(() => {})
    }, [backendUrl])

    if (!token) return <div className='empty-panel my-16'>Sign in to see your appointments. <Link to='/login'>Sign in</Link></div>

    return (
        <main className='appointments-page'>
            <div className='page-intro'><span className='eyebrow'>Your care, organized</span><h1>My appointments</h1><p>Review your upcoming visits and past appointments in one place. Times shown in {bookingTimezone}.</p></div>
            <div className='appointments-list'>
                {!appointments.length && <div className='empty-panel'>{loading ? 'Loading appointments…' : <>No appointments yet. <Link to='/doctors'>Find a doctor</Link></>}</div>}
                {appointments.map((item, index) => (
                    <article key={item._id || index} className='appointment-list-card'>
                        <div className='appointment-list-photo'>
                            <img src={item.docData.image} alt={item.docData.name} />
                        </div>
                        <div className='appointment-list-details'>
                            <span className='eyebrow'>{item.docData.speciality}</span>
                            <h2>{item.docData.name}</h2>
                            <p><strong>Date & time</strong> {slotDateFormat(item.slotDate)} · {item.slotTime}</p>
                            <p><strong>Address</strong> {[item.docData.address?.line1, item.docData.address?.line2].filter(Boolean).join(', ')}</p>
                            <p><strong>Status</strong> {item.cancelled ? 'Cancelled' : item.isCompleted ? 'Completed' : item.confirmed ? 'Confirmed by doctor' : 'Awaiting doctor confirmation'}</p>
                        </div>
                        <div className='appointment-list-actions'>
                            {!item.cancelled && !item.payment && !item.isCompleted && (paymentMethods.stripe || paymentMethods.razorpay) && payment !== item._id && <button onClick={() => setPayment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>Pay Online</button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && paymentMethods.stripe && payment === item._id && <button disabled={Boolean(paymentLoading)} onClick={() => appointmentStripe(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 hover:text-white transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.stripe_logo} alt="Stripe" /></button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && paymentMethods.razorpay && payment === item._id && <button disabled={Boolean(paymentLoading)} onClick={() => appointmentRazorpay(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 hover:text-white transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.razorpay_logo} alt="Razorpay" /></button>}
                            {!item.cancelled && item.payment && !item.isCompleted && <button className='sm:min-w-48 py-2 border rounded text-[#696969]  bg-[#EAEFFF]'>Paid</button>}

                            {item.isCompleted && <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>Completed</button>}

                            {!item.cancelled && !item.isCompleted && !item.payment && <button onClick={() => cancelAppointment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel appointment</button>}
                            {item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment cancelled</button>}
                        </div>
                    </article>
                ))}
            </div>
        </main>
    )
}

export default MyAppointments
