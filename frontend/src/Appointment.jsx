import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from './context/AppContext'
import { assets } from './assets/assets'
import RelatedDoctors from './components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'react-toastify'

const Appointment = () => {
  const { docId } = useParams()
  const navigate = useNavigate()
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [isBooking, setIsBooking] = useState(false)

  const fetchDocInfo = async () => {
    const doc = doctors.find((doc) => doc._id === docId)
    if (doc) {
      setDocInfo({ ...doc, slots_booked: doc.slots_booked || {} })
    }
  }

  const getAvailableSlots = () => {
    if (!docInfo) return

    const today = new Date()
    const allSlots = []

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      const endTime = new Date(currentDate)
      endTime.setHours(21, 0, 0, 0)

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }

      const timeSlots = []

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })

        const day = currentDate.getDate()
        const month = currentDate.getMonth() + 1
        const year = currentDate.getFullYear()
        const slotDate = `${day}_${month}_${year}`
        const slotTimeStr = formattedTime

        const isSlotAvailable =
          !docInfo?.slots_booked?.[slotDate] ||
          !docInfo.slots_booked[slotDate].includes(slotTimeStr)

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime
          })
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      allSlots.push(timeSlots)
    }

    setDocSlots(allSlots)
  }

  const bookAppointment = async () => {
    if (!token) {
      toast.warning('Please login to book an appointment')
      return navigate('/login')
    }

    if (!docSlots[slotIndex] || docSlots[slotIndex].length === 0) {
      return toast.warning('No slots available for the selected date. Please pick another date.')
    }

    if (!slotTime) {
      return toast.warning('Please select a preferred time slot before proceeding')
    }

    const date = docSlots[slotIndex][0].datetime
    let day = date.getDate()
    let month = date.getMonth() + 1
    let year = date.getFullYear()
    const slotDate = day + "_" + month + "_" + year

    try {
      setIsBooking(true)
      const { data } = await axios.post(backendUrl + '/api/user/book-appointment', { docId, slotDate, slotTime }, { headers: { token } })
      if (data.success) {
        toast.success(data.message)
        getDoctorsData()
        navigate('/my-appointments')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    } finally {
      setIsBooking(false)
    }
  }

  useEffect(() => {
    if (doctors.length > 0) {
      fetchDocInfo()
    }
  }, [doctors, docId])

  useEffect(() => {
    if (docInfo) {
      getAvailableSlots()
    }
  }, [docInfo])

  return (
    docInfo && (
      <div>
        {/* Doctor details */}
        <div className='flex flex-col sm:flex-row gap-4'>
          <div>
            <img className='bg-primary w-full sm:max-w-72 rounded-lg object-cover' src={docInfo.image} alt="" />
          </div>
          <div className='flex-1 border border-[#ADADAD] rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0 shadow-sm'>
            <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>
              {docInfo.name} <img src={assets.verified_icon} alt="" />
            </p>
            <div className='flex items-center gap-2 mt-1 text-gray-600'>
              <p>{docInfo.degree} - {docInfo.speciality}</p>
              <button className='py-0.5 px-2 border text-xs rounded-full bg-blue-50 text-primary border-primary'>{docInfo.experience}</button>
            </div>
            <div>
              <p className='flex items-center gap-1 text-sm font-medium text-[#262626] mt-3'>
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{docInfo.about}</p>
            </div>
            <p className='text-gray-600 font-medium mt-4'>
              Appointment fee: <span className='text-gray-800 font-semibold'>{currencySymbol} {docInfo.fees}</span>
            </p>
          </div>
        </div>

        {/* Booking Slots */}
        <div className='sm:ml-72 sm:pl-4 mt-8 font-medium text-[#565656]'>
          <p className='text-lg font-semibold text-gray-800'>Book an Appointment Slot</p>

          {/* Days Scroll */}
          <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4 pb-2'>
            {docSlots.length > 0 &&
              docSlots.map((item, index) => {
                const dayDate = item[0] ? item[0].datetime : null
                const isSelected = slotIndex === index
                return (
                  <div
                    onClick={() => {
                      setSlotIndex(index)
                      setSlotTime('')
                    }}
                    key={index}
                    className={`text-center py-4 px-3 min-w-16 rounded-2xl cursor-pointer transition-all ${
                      isSelected ? 'bg-primary text-white shadow-md' : 'border border-[#DDDDDD] hover:border-primary'
                    }`}
                  >
                    <p className='text-xs font-medium'>{dayDate ? daysOfWeek[dayDate.getDay()] : 'DAY'}</p>
                    <p className='text-lg font-bold mt-1'>{dayDate ? dayDate.getDate() : index + 1}</p>
                  </div>
                )
              })}
          </div>

          {/* Time Slots Scroll */}
          <div className='mt-4'>
            <p className='text-xs text-gray-500 mb-2'>Select Time:</p>
            {docSlots.length > 0 && docSlots[slotIndex] && docSlots[slotIndex].length > 0 ? (
              <div className='flex items-center gap-3 w-full overflow-x-scroll pb-2'>
                {docSlots[slotIndex].map((item, index) => (
                  <p
                    onClick={() => setSlotTime(item.time)}
                    key={index}
                    className={`text-sm font-medium flex-shrink-0 px-5 py-2 rounded-full cursor-pointer transition-all ${
                      item.time === slotTime
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-gray-600 border border-gray-300 hover:border-primary'
                    }`}
                  >
                    {item.time.toLowerCase()}
                  </p>
                ))}
              </div>
            ) : (
              <p className='text-sm text-gray-400 italic py-2'>No open slots available for this day.</p>
            )}
          </div>

          {/* Book Button */}
          <button
            onClick={bookAppointment}
            disabled={isBooking}
            className='bg-primary text-white text-sm font-medium px-16 py-3 rounded-full my-6 hover:bg-primary/90 transition-all disabled:opacity-50'
          >
            {isBooking ? 'Booking...' : 'Confirm Appointment'}
          </button>
        </div>

        {/* Related Doctors */}
        <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
      </div>
    )
  )
}

export default Appointment
