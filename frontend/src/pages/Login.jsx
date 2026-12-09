import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext)
  const [state, setState] = useState('Sign Up')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Account created successfully!')
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Logged in successfully!')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  const fillDemoPatient = () => {
    setState('Login')
    setEmail('patient@mediconnect.com')
    setPassword('password123')
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center justify-center py-10'>
      <div className='flex flex-col gap-4 p-8 w-full max-w-md border border-gray-100 rounded-2xl text-gray-600 text-sm shadow-xl bg-white'>
        <div className='text-center'>
          <img src={assets.logo} alt="MediConnect" className="w-44 mb-3 mx-auto" />
          <h2 className='text-2xl font-bold text-gray-800'>{state === 'Sign Up' ? 'Create Patient Account' : 'Welcome Back'}</h2>
          <p className='text-xs text-gray-500 mt-1'>
            {state === 'Sign Up' ? 'Sign up to book and manage your doctor appointments' : 'Sign in to access your appointments and medical records'}
          </p>
        </div>

        {state === 'Sign Up' && (
          <div className='w-full'>
            <label className='text-xs font-semibold text-gray-700 uppercase'>Full Name</label>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:outline-none focus:border-primary text-gray-800'
              type="text"
              placeholder="e.g. Sarah Jenkins"
              required
            />
          </div>
        )}

        <div className='w-full'>
          <label className='text-xs font-semibold text-gray-700 uppercase'>Email Address</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:outline-none focus:border-primary text-gray-800'
            type="email"
            placeholder="you@example.com"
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
            placeholder="Minimum 8 characters"
            minLength={8}
            required
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='bg-primary text-white w-full py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm mt-1 disabled:opacity-50'
        >
          {loading ? 'Processing...' : state === 'Sign Up' ? 'Create Account' : 'Sign In'}
        </button>

        <div className='flex items-center justify-between text-xs pt-1'>
          {state === 'Sign Up' ? (
            <p>
              Already registered?{' '}
              <span onClick={() => setState('Login')} className='text-primary font-semibold underline cursor-pointer'>
                Sign in here
              </span>
            </p>
          ) : (
            <p>
              Need an account?{' '}
              <span onClick={() => setState('Sign Up')} className='text-primary font-semibold underline cursor-pointer'>
                Register here
              </span>
            </p>
          )}

          {state === 'Login' && (
            <button
              type='button'
              onClick={fillDemoPatient}
              className='text-xs text-gray-400 hover:text-primary transition-colors underline'
            >
              Fill Demo Patient
            </button>
          )}
        </div>

        <hr className='border-gray-100 my-1' />

        <div className='text-center pt-1'>
          <p className='text-xs text-gray-500'>
            Are you a Healthcare Provider or Platform Admin?
          </p>
          <a
            href={import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174'}
            target='_blank'
            rel='noreferrer'
            className='inline-block mt-2 text-xs font-semibold text-primary hover:underline'
          >
            Access Doctor & Admin Portal →
          </a>
        </div>
      </div>
    </form>
  )
}

export default Login