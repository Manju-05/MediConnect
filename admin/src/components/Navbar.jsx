import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import { useNavigate, useLocation } from 'react-router-dom'

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext)
  const navigate = useNavigate()
  const location = useLocation()

  const logout = () => {
    navigate('/')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')
  }

  const goToUserPanel = () => {
    window.location.href = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173'
  }

  const isOnDashboard = location.pathname === '/admin-dashboard'

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      <div className='flex items-center gap-3 text-xs'>

        {/* Logo */}
        <img
          onClick={() => navigate('/')}
          className='w-36 sm:w-40 cursor-pointer'
          src={assets.admin_logo}
          alt="Logo"
        />

        {/* Role Label */}
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>
          Admin
        </p>

        {/* User Panel Button */}
        {isOnDashboard && (
          <button
            onClick={goToUserPanel}
            className='ml-2 text-white bg-primary hover:bg-gray-700 px-3 py-1.5 rounded-full text-xs'
          >
            User Panel
          </button>
        )}
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className='bg-primary text-white text-sm px-10 py-2 rounded-full'
      >
        Logout
      </button>
    </div>
  )
}

export default Navbar
