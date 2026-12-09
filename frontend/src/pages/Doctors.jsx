import React, { useContext, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const specialtiesList = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist'
]

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const { doctors, currencySymbol } = useContext(AppContext)

  const applyFilter = () => {
    let result = doctors

    if (speciality) {
      result = result.filter(doc => doc.speciality.toLowerCase() === speciality.toLowerCase())
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter(doc =>
        doc.name.toLowerCase().includes(q) ||
        doc.speciality.toLowerCase().includes(q) ||
        (doc.degree && doc.degree.toLowerCase().includes(q))
      )
    }

    setFilterDoc(result)
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality, searchQuery])

  return (
    <div className='py-6'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200'>
        <div>
          <h1 className='text-2xl font-bold text-gray-800'>Find Trusted Doctors</h1>
          <p className='text-sm text-gray-500 mt-1'>Browse specialists, view verified availability, and schedule instantly.</p>
        </div>

        {/* Search input */}
        <div className='relative max-w-xs w-full'>
          <input
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search doctor or specialty...'
            className='w-full border border-gray-300 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-primary shadow-sm'
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className='absolute right-3 top-2.5 text-xs text-gray-400 hover:text-gray-600'
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className='flex flex-col sm:flex-row items-start gap-6 mt-6'>
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setShowFilter(!showFilter)}
          className={`py-2 px-4 border rounded-lg text-sm font-medium transition-all sm:hidden ${
            showFilter ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700'
          }`}
        >
          {showFilter ? 'Hide Filters' : 'Filter by Specialty'}
        </button>

        {/* Sidebar Filters */}
        <div className={`flex-col gap-2.5 text-sm min-w-56 ${showFilter ? 'flex w-full' : 'hidden sm:flex'}`}>
          <p className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 hidden sm:block'>Specialties</p>
          <p
            onClick={() => navigate('/doctors')}
            className={`px-4 py-2.5 border rounded-xl transition-all cursor-pointer font-medium ${
              !speciality ? 'bg-primary text-white border-primary shadow-sm' : 'border-gray-200 hover:border-primary bg-white text-gray-700'
            }`}
          >
            All Specialties ({doctors.length})
          </p>
          {specialtiesList.map((item) => {
            const isSelected = speciality?.toLowerCase() === item.toLowerCase()
            const count = doctors.filter(d => d.speciality.toLowerCase() === item.toLowerCase()).length
            return (
              <p
                key={item}
                onClick={() => isSelected ? navigate('/doctors') : navigate(`/doctors/${item}`)}
                className={`px-4 py-2.5 border rounded-xl transition-all cursor-pointer flex items-center justify-between font-medium ${
                  isSelected ? 'bg-primary text-white border-primary shadow-sm' : 'border-gray-200 hover:border-primary bg-white text-gray-700'
                }`}
              >
                <span>{item}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {count}
                </span>
              </p>
            )
          })}
        </div>

        {/* Doctors Grid */}
        <div className='w-full'>
          {filterDoc.length === 0 ? (
            <div className='bg-white rounded-2xl border border-gray-200 p-12 text-center'>
              <p className='text-lg font-semibold text-gray-700'>No doctors found</p>
              <p className='text-sm text-gray-500 mt-1 max-w-md mx-auto'>
                {searchQuery
                  ? `No doctor matches "${searchQuery}". Try a different name or specialty.`
                  : 'No doctors are available under this specialty currently.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  navigate('/doctors')
                }}
                className='mt-5 bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-all'
              >
                View All Doctors
              </button>
            </div>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5'>
              {filterDoc.map((item, index) => (
                <div
                  onClick={() => {
                    navigate(`/appointment/${item._id}`)
                    scrollTo(0, 0)
                  }}
                  className='bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col group'
                  key={item._id || index}
                >
                  <div className='relative bg-[#EAEFFF] overflow-hidden aspect-[4/3]'>
                    <img className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' src={item.image} alt={item.name} />
                    <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md ${
                      item.available ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}>
                      {item.available ? '● Available' : 'Offline'}
                    </span>
                  </div>

                  <div className='p-4 flex-1 flex flex-col justify-between'>
                    <div>
                      <div className='flex items-center justify-between text-xs text-primary font-medium mb-1'>
                        <span>{item.speciality}</span>
                        {item.experience && <span className='text-gray-400'>{item.experience}</span>}
                      </div>
                      <p className='text-gray-900 text-base font-semibold group-hover:text-primary transition-colors'>{item.name}</p>
                      <p className='text-gray-500 text-xs mt-0.5'>{item.degree}</p>
                    </div>

                    <div className='mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm'>
                      <span className='text-gray-500 text-xs'>Fee: <strong className='text-gray-800 text-sm font-semibold'>{currencySymbol}{item.fees}</strong></span>
                      <span className='text-primary text-xs font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1'>
                        Book Now →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors
