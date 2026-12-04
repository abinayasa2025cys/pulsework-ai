import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'

// Zod validation schema
const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),

  password: z.string()
    .min(6, 'Password must contain at least 6 characters')
})

function Login() {
  const navigate = useNavigate()

  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema)
  })

  // Login Submit
  const onSubmit = async (data) => {
    setServerError('')
    setLoading(true)

    try {
      const response = await API.post('/auth/login', {
        email: data.email,
        password: data.password
      })

      // JWT is automatically stored in an HTTP-only cookie
      // No need to store the token in localStorage

      // Store user details only
      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      )

      alert('Login Successful!')

      navigate('/dashboard')

    } catch (error) {
      setServerError(
        error.response?.data?.message ||
        'Login failed. Please check your backend connection.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#EBE8D8] flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl">

        <h1 className="text-3xl font-bold text-[#455230] text-center mb-2">
          PULSEWORK<span className="text-[#637545]">_AI</span>
        </h1>

        <h2 className="text-2xl font-bold text-[#455230] mt-8 mb-2">
          Welcome Back!
        </h2>

        <p className="text-[#637545] mb-8">
          Login to continue to your workspace.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Email */}
          <div className="mb-6">

            <label className="block font-semibold text-[#455230] mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register('email')}
              className="w-full p-4 rounded-xl border border-[#9BA685] outline-none focus:ring-2 focus:ring-[#637545]"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-2">
                {errors.email.message}
              </p>
            )}

          </div>

          {/* Password */}
          <div className="mb-8">

            <label className="block font-semibold text-[#455230] mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register('password')}
              className="w-full p-4 rounded-xl border border-[#9BA685] outline-none focus:ring-2 focus:ring-[#637545]"
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-2">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* Backend Error */}
          {serverError && (
            <p className="text-red-600 text-sm mb-4 text-center">
              {serverError}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#637545] text-white p-4 rounded-xl font-bold hover:bg-[#455230] transition disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login →'}
          </button>

        </form>

        {/* Create Account */}
        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{' '}

          <Link
            to="/register"
            className="text-[#637545] font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login;