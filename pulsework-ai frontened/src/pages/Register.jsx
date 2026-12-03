import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

const registerSchema = z.object({
  name: z.string().min(3, 'Name must contain at least 3 characters'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must contain at least 6 characters'),
  confirmPassword: z.string().min(6, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})

function Register() {
  const navigate = useNavigate()

  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data) => {
    setServerError('')
    setLoading(true)

    try {
      const response = await API.post('/auth/register', {
        name: data.name,
        email: data.email,
        password: data.password
      })

      alert(response.data.message || 'Account Created Successfully!')
      navigate('/login')

    } catch (error) {
      setServerError(
        error.response?.data?.message ||
        'Registration failed. Please check your backend connection.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#EBE8D8] flex items-center justify-center px-4 py-10">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-[#455230] text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Join PULSEWORK_AI today
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-[#455230] font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              {...register('name')}
              className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#637545]"
            />
            <p className="text-red-500 text-sm">{errors.name?.message}</p>
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#455230] font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register('email')}
              className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#637545]"
            />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>

          {/* Password */}
          <div>
            <label className="block text-[#455230] font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              {...register('password')}
              className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#637545]"
            />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-[#455230] font-medium mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              {...register('confirmPassword')}
              className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#637545]"
            />
            <p className="text-red-500 text-sm">
              {errors.confirmPassword?.message}
            </p>
          </div>

          {/* Backend Error */}
          {serverError && (
            <p className="text-red-600 text-sm text-center">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#637545] text-white py-3 rounded-lg font-semibold hover:bg-[#455230] transition disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#637545] font-semibold hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Register;