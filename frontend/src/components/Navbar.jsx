import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData, setUserData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
    setUserData(false)
    navigate('/login')
  }

  return (
    <header className='flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur z-30'>
      <img
        onClick={() => navigate('/')}
        src={assets.logo || '/fallback-logo.png'}
        alt="MediConnect"
        className="w-40 sm:w-44 cursor-pointer object-contain"
      />

      <nav className='hidden md:flex items-center gap-6 font-medium text-gray-700'>
        <NavLink to='/' className={({ isActive }) => `py-1 transition-colors ${isActive ? 'text-primary border-b-2 border-primary font-semibold' : 'hover:text-primary'}`}>
          HOME
        </NavLink>
        <NavLink to='/doctors' className={({ isActive }) => `py-1 transition-colors ${isActive ? 'text-primary border-b-2 border-primary font-semibold' : 'hover:text-primary'}`}>
          ALL DOCTORS
        </NavLink>
        <NavLink to='/about' className={({ isActive }) => `py-1 transition-colors ${isActive ? 'text-primary border-b-2 border-primary font-semibold' : 'hover:text-primary'}`}>
          ABOUT
        </NavLink>
        <NavLink to='/contact' className={({ isActive }) => `py-1 transition-colors ${isActive ? 'text-primary border-b-2 border-primary font-semibold' : 'hover:text-primary'}`}>
          CONTACT
        </NavLink>
      </nav>

      <div className='flex items-center gap-3'>
        {/* Admin Portal quick link */}
        <a
          href={import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174'}
          target='_blank'
          rel='noreferrer'
          className='hidden lg:inline-flex items-center gap-1 text-xs border border-gray-300 text-gray-600 px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-all font-medium'
        >
          <span>Admin Portal</span> ↗
        </a>

        {token ? (
          <div className='flex items-center gap-2 cursor-pointer group relative'>
            <img
              className='w-10 h-10 rounded-full object-cover border border-primary/30'
              src={userData?.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
              alt="profile"
            />
            <img className='w-2.5 transition-transform group-hover:rotate-180' src={assets.dropdown_icon || '/fallback-icon.png'} alt="dropdown" />
            <div className='absolute top-0 right-0 pt-14 text-sm font-medium text-gray-700 z-20 hidden group-hover:block'>
              <div className='min-w-52 bg-white rounded-xl shadow-xl border border-gray-100 flex flex-col p-2 divide-y divide-gray-100'>
                <div className='px-4 py-2'>
                  <p className='text-xs text-gray-400 uppercase font-semibold'>Signed in as</p>
                  <p className='text-sm font-semibold text-gray-800 truncate'>{userData?.name || 'Patient'}</p>
                </div>
                <div className='py-1'>
                  <p onClick={() => navigate('/my-profile')} className='px-4 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors'>
                    My Profile
                  </p>
                  <p onClick={() => navigate('/my-appointments')} className='px-4 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors'>
                    My Appointments
                  </p>
                </div>
                <div className='pt-1'>
                  <p onClick={logout} className='px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer transition-colors'>
                    Logout
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='bg-primary text-white text-xs sm:text-sm px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 transition-all shadow-sm'
          >
            Create Account
          </button>
        )}

        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden cursor-pointer' src={assets.menu_icon} alt="Menu" />

        {/* ---- Mobile Drawer Menu ---- */}
        <div className={`md:hidden fixed inset-0 z-50 bg-black/40 transition-opacity ${showMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className={`fixed right-0 top-0 bottom-0 w-3/4 max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between transition-transform duration-300 ${showMenu ? 'translate-x-0' : 'translate-x-full'}`}>
            <div>
              <div className='flex items-center justify-between pb-4 border-b border-gray-100'>
                <img src={assets.logo} className='w-32' alt="MediConnect" />
                <button onClick={() => setShowMenu(false)} className='text-gray-400 hover:text-gray-600 text-xl font-bold p-1'>
                  ✕
                </button>
              </div>

              {token && (
                <div className='flex items-center gap-3 py-4 border-b border-gray-100'>
                  <img
                    className='w-10 h-10 rounded-full object-cover border border-primary/30'
                    src={userData?.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                    alt="avatar"
                  />
                  <div className='truncate'>
                    <p className='text-sm font-semibold text-gray-800'>{userData?.name || 'Patient'}</p>
                    <p className='text-xs text-gray-400'>{userData?.email}</p>
                  </div>
                </div>
              )}

              <ul className='flex flex-col gap-1 mt-4 text-base font-medium text-gray-700'>
                <NavLink onClick={() => setShowMenu(false)} to='/' className={({ isActive }) => `px-3 py-2 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50'}`}>
                  HOME
                </NavLink>
                <NavLink onClick={() => setShowMenu(false)} to='/doctors' className={({ isActive }) => `px-3 py-2 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50'}`}>
                  ALL DOCTORS
                </NavLink>
                <NavLink onClick={() => setShowMenu(false)} to='/about' className={({ isActive }) => `px-3 py-2 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50'}`}>
                  ABOUT
                </NavLink>
                <NavLink onClick={() => setShowMenu(false)} to='/contact' className={({ isActive }) => `px-3 py-2 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50'}`}>
                  CONTACT
                </NavLink>

                {token && (
                  <>
                    <hr className='my-2 border-gray-100' />
                    <NavLink onClick={() => setShowMenu(false)} to='/my-profile' className={({ isActive }) => `px-3 py-2 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50'}`}>
                      My Profile
                    </NavLink>
                    <NavLink onClick={() => setShowMenu(false)} to='/my-appointments' className={({ isActive }) => `px-3 py-2 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-50'}`}>
                      My Appointments
                    </NavLink>
                  </>
                )}
              </ul>
            </div>

            <div className='pt-4 border-t border-gray-100 flex flex-col gap-2'>
              <a
                href={import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174'}
                target='_blank'
                rel='noreferrer'
                className='text-center text-xs border border-gray-300 text-gray-600 py-2 rounded-lg font-medium'
              >
                Admin / Doctor Portal ↗
              </a>

              {token ? (
                <button
                  onClick={() => {
                    setShowMenu(false)
                    logout()
                  }}
                  className='w-full py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100'
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowMenu(false)
                    navigate('/login')
                  }}
                  className='w-full py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90'
                >
                  Login / Register
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
