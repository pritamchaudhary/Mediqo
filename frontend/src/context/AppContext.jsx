import { createContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'
import { fillSpecialties } from '../data/catalog'
import { demoDoctors } from '../data/demoDoctors'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '₹'
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [realDoctors, setRealDoctors] = useState([])
    const doctors = useMemo(() => fillSpecialties(realDoctors, demoDoctors), [realDoctors])
    const [doctorsLoading, setDoctorsLoading] = useState(true)
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '')
    const [userData, setUserData] = useState(false)

    // Getting Doctors using API
    const getDoctosData = async () => {

        try {
            setDoctorsLoading(true)

            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setRealDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setDoctorsLoading(false)
        }

    }

    // Getting User Profile using API
    const loadUserProfileData = async () => {

        try {

            const { data } = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })

            if (data.success) {
                setUserData(data.userData)
            } else {
                setUserData(false)
                if (/not authorized|jwt|expired|invalid token/i.test(data.message || '')) {
                    localStorage.removeItem('token')
                    setToken('')
                    toast.error('Your session has expired. Please sign in again.')
                } else {
                    toast.error(data.message)
                }
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    useEffect(() => {
        getDoctosData()
    }, [])

    useEffect(() => {
        if (token) {
            loadUserProfileData()
        } else {
            setUserData(false)
        }
    }, [token])

    const value = {
        doctors, realDoctors, doctorsLoading, getDoctosData,
        currencySymbol,
        backendUrl,
        token, setToken,
        userData, setUserData, loadUserProfileData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider
