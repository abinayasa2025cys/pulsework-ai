import { useEffect, useState } from 'react'
import API from '../services/api'
import { Link } from 'react-router-dom'

function Settings() {
  const [user, setUser] = useState({
    name: '',
    email: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Fetch logged-in user's profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get('/auth/profile')

        const profile = response.data.user || response.data

        setUser({
          name: profile.name || '',
          email: profile.email || ''
        })

      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load profile.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  // Handle input changes
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  // Update profile in MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const response = await API.put('/auth/profile', {
        name: user.name,
        email: user.email
      })

      const updatedUser = response.data.user || response.data

      setUser({
        name: updatedUser.name,
        email: updatedUser.email
      })

      // Update locally stored user details
      localStorage.setItem('user', JSON.stringify(updatedUser))

      setSuccess('Profile updated successfully!')

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update profile.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#EBE8D8]">
        <p className="text-[#455230] font-semibold">
          Loading settings...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#EBE8D8] p-6 md:p-10">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-3xl font-bold text-[#455230]">
              Settings
            </h1>

            <p className="text-[#637545] mt-2">
              Manage your account and preferences.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="bg-[#637545] text-white px-5 py-3 rounded-xl hover:bg-[#455230]"
          >
            Back to Dashboard
          </Link>

        </div>

        {/* Account Settings */}
        <div className="bg-white p-8 rounded-2xl shadow-md mb-8">

          <h2 className="text-xl font-bold text-[#455230] mb-2">
            Account Settings
          </h2>

          <p className="text-gray-500 mb-6">
            Update your personal information.
          </p>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="mb-5">

              <label className="block font-semibold text-[#455230] mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                required
                className="w-full p-4 border border-[#9BA685] rounded-xl outline-none focus:ring-2 focus:ring-[#637545]"
              />

            </div>

            {/* Email */}
            <div className="mb-6">

              <label className="block font-semibold text-[#455230] mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                required
                className="w-full p-4 border border-[#9BA685] rounded-xl outline-none focus:ring-2 focus:ring-[#637545]"
              />

            </div>

            {/* Error */}
            {error && (
              <p className="text-red-600 mb-4">
                {error}
              </p>
            )}

            {/* Success */}
            {success && (
              <p className="text-green-700 mb-4">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="bg-[#637545] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#455230] disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>

          </form>

        </div>

        {/* Application Settings */}
        <div className="bg-white p-8 rounded-2xl shadow-md mb-8">

          <h2 className="text-xl font-bold text-[#455230] mb-2">
            Application Settings
          </h2>

          <p className="text-gray-500">
            Manage your application preferences.
          </p>

          <p className="text-[#637545] mt-4">
            More settings coming soon.
          </p>

        </div>

        {/* Security */}
        <div className="bg-white p-8 rounded-2xl shadow-md">

          <h2 className="text-xl font-bold text-[#455230] mb-2">
            Security
          </h2>

          <p className="text-gray-500">
            Your account is protected using JWT authentication.
          </p>

        </div>

      </div>

    </div>
  )
}

export default Settings