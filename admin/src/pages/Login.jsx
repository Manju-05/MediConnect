import axios from 'axios'
import React, { useContext, useState } from 'react'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173'

  const { setAToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
      if (data.success) {
        setAToken(data.token)
        localStorage.setItem('aToken', data.token)
        toast.success('Admin login successful!')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  const fillDemoCredentials = () => {
    setEmail('admin@mediconnect.com')
    setPassword('admin12345')
  }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[85vh] flex items-center justify-center py-10 px-4'>
      <div className='flex flex-col gap-4 p-8 w-full max-w-md border border-gray-100 rounded-2xl text-gray-600 text-sm shadow-xl bg-white'>
        <div className='text-center'>
          <img src={assets.admin_logo} alt="MediConnect" className="w-44 mb-3 mx-auto" />
          <h2 className='text-2xl font-bold text-gray-800'>
            <span className='text-primary'>Admin</span> Portal
          </h2>
          <p className='text-xs text-gray-500 mt-1'>
            Manage platform doctors, appointments, and global settings
          </p>
        </div>

        <div className='w-full'>
          <label className='text-xs font-semibold text-gray-700 uppercase'>Email Address</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:outline-none focus:border-primary text-gray-800'
            type="email"
            placeholder='admin@mediconnect.com'
            required
          />
        </div>

        <div className='w-full'>
          <label className='text-xs font-semibold text-gray-700 uppercase'>Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:outline-none focus:border-primary text-gray-800'
            type="password"
            placeholder="Enter password"
            required
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='bg-primary text-white w-full py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm mt-1 disabled:opacity-50'
        >
          {loading ? 'Authenticating...' : 'Sign In as Admin'}
        </button>

        <div className='flex items-center justify-between text-xs pt-1'>
          <span className='text-gray-400'>Testing?</span>
          <button
            type='button'
            onClick={fillDemoCredentials}
            className='text-primary font-semibold hover:underline'
          >
            Fill Demo Admin Credentials
          </button>
        </div>

        <hr className='border-gray-100 my-1' />

        <div className='text-center pt-1'>
          <a
            href={frontendUrl}
            className='text-xs text-gray-500 hover:text-primary transition-colors inline-flex items-center gap-1 font-medium'
          >
            ← Back to Patient Portal
          </a>
        </div>
      </div>
    </form>
  )
}

export default Login
