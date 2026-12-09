import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyProfile = () => {
    const navigate = useNavigate()
    const [isEdit, setIsEdit] = useState(false)
    const [isUpdating, setIsUpdating] = useState(false)

    const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

    const updateUserProfileData = async () => {
        try {
            setIsUpdating(true)
            const payload = {
                name: userData.name,
                phone: userData.phone,
                address: userData.address || { line1: '', line2: '' },
                gender: userData.gender || 'Not Selected',
                dob: userData.dob || 'Not Selected',
            }

            const { data } = await axios.post(backendUrl + '/api/user/update-profile', payload, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                await loadUserProfileData()
                setIsEdit(false)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setIsUpdating(false)
        }
    }

    if (!token) {
        return (
            <div className='min-h-[50vh] flex flex-col items-center justify-center text-center p-6'>
                <p className='text-xl font-medium text-gray-700'>Please login to view and edit your profile</p>
                <p className='text-sm text-gray-500 mt-2 mb-6'>Manage your contact information, appointments, and personal health details.</p>
                <button
                    onClick={() => navigate('/login')}
                    className='bg-primary text-white px-8 py-2.5 rounded-full hover:bg-primary/90 transition-all font-medium text-sm'
                >
                    Login / Create Account
                </button>
            </div>
        )
    }

    if (!userData) {
        return (
            <div className='min-h-[50vh] flex items-center justify-center text-gray-500 text-sm'>
                <div className='animate-pulse flex flex-col items-center gap-3'>
                    <div className='w-28 h-28 bg-gray-200 rounded-full'></div>
                    <div className='h-4 w-40 bg-gray-200 rounded'></div>
                    <div className='h-3 w-60 bg-gray-200 rounded'></div>
                </div>
            </div>
        )
    }

    return (
        <div className='max-w-xl mx-auto flex flex-col gap-4 text-sm pt-8 pb-16 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm mt-6'>
            <div className='flex items-center gap-5'>
                <img className='w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-primary/20 shadow-sm' src={userData.image} alt="Profile" />

                <div className='flex-1'>
                    {isEdit ? (
                        <input
                            className='border border-gray-300 rounded-lg px-3 py-1.5 text-xl sm:text-2xl font-semibold text-gray-800 w-full focus:outline-none focus:border-primary'
                            type="text"
                            placeholder="Your Name"
                            onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                            value={userData.name}
                        />
                    ) : (
                        <p className='font-semibold text-2xl sm:text-3xl text-gray-800'>{userData.name}</p>
                    )}
                    <p className='text-xs text-gray-500 mt-1'>Patient Profile</p>
                </div>
            </div>

            <hr className='border-gray-200 my-2' />

            <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-primary'>Contact Information</p>
                <div className='grid grid-cols-[1fr_2.5fr] gap-y-3 mt-3 text-gray-700 items-center'>
                    <p className='font-medium text-gray-500'>Email:</p>
                    <p className='text-gray-900 font-medium truncate'>{userData.email}</p>

                    <p className='font-medium text-gray-500'>Phone:</p>
                    {isEdit ? (
                        <input
                            className='border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-full focus:outline-none focus:border-primary'
                            type="text"
                            placeholder="Phone Number"
                            onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                            value={userData.phone}
                        />
                    ) : (
                        <p className='text-gray-900'>{userData.phone || 'Not provided'}</p>
                    )}

                    <p className='font-medium text-gray-500'>Address:</p>
                    {isEdit ? (
                        <div className='flex flex-col gap-2'>
                            <input
                                className='border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-full focus:outline-none focus:border-primary'
                                type="text"
                                placeholder="Address Line 1"
                                onChange={(e) => setUserData(prev => ({
                                    ...prev,
                                    address: { ...(prev.address || {}), line1: e.target.value }
                                }))}
                                value={userData.address?.line1 || ''}
                            />
                            <input
                                className='border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-full focus:outline-none focus:border-primary'
                                type="text"
                                placeholder="Address Line 2 (City, Area)"
                                onChange={(e) => setUserData(prev => ({
                                    ...prev,
                                    address: { ...(prev.address || {}), line2: e.target.value }
                                }))}
                                value={userData.address?.line2 || ''}
                            />
                        </div>
                    ) : (
                        <p className='text-gray-700 leading-relaxed'>
                            {userData.address?.line1 || 'No address specified'}
                            {userData.address?.line2 ? `, ${userData.address.line2}` : ''}
                        </p>
                    )}
                </div>
            </div>

            <hr className='border-gray-200 my-2' />

            <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-primary'>Personal Information</p>
                <div className='grid grid-cols-[1fr_2.5fr] gap-y-3 mt-3 text-gray-700 items-center'>
                    <p className='font-medium text-gray-500'>Gender:</p>
                    {isEdit ? (
                        <select
                            className='border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-full max-w-xs focus:outline-none focus:border-primary bg-white'
                            onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                            value={userData.gender}
                        >
                            <option value="Not Selected">Not Selected</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    ) : (
                        <p className='text-gray-900'>{userData.gender || 'Not Selected'}</p>
                    )}

                    <p className='font-medium text-gray-500'>Date of Birth:</p>
                    {isEdit ? (
                        <input
                            className='border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-full max-w-xs focus:outline-none focus:border-primary bg-white'
                            type='date'
                            onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
                            value={userData.dob}
                        />
                    ) : (
                        <p className='text-gray-900'>{userData.dob || 'Not Selected'}</p>
                    )}
                </div>
            </div>

            <div className='mt-6 pt-4 border-t border-gray-100 flex items-center gap-4'>
                {isEdit ? (
                    <>
                        <button
                            onClick={updateUserProfileData}
                            disabled={isUpdating}
                            className='bg-primary text-white px-8 py-2.5 rounded-full hover:bg-primary/90 transition-all font-medium text-sm shadow-sm disabled:opacity-50'
                        >
                            {isUpdating ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                            onClick={() => setIsEdit(false)}
                            className='border border-gray-300 text-gray-600 px-6 py-2.5 rounded-full hover:bg-gray-50 transition-all text-sm'
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => setIsEdit(true)}
                        className='border border-primary text-primary px-8 py-2.5 rounded-full hover:bg-primary hover:text-white transition-all font-medium text-sm'
                    >
                        Edit Profile
                    </button>
                )}
            </div>
        </div>
    )
}

export default MyProfile
