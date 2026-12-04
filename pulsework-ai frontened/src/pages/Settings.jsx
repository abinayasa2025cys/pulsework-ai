import { useEffect, useState } from 'react'
import API from '../services/api'
import { Link } from 'react-router-dom'

function Settings() {
  const [user, setUser] = useState({
    name: '',
    email: ''
  })

  const [profileImage, setProfileImage] = useState({
    secure_url: '',
    public_id: ''
  })

  const [selectedImage, setSelectedImage] = useState(null)
  const [preview, setPreview] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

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

        setProfileImage(profile.profileImage || {
          secure_url: '',
          public_id: ''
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

  // Select profile image
  const handleImageChange = (e) => {
    const file = e.target.files[0]

    setError('')
    setSuccess('')

    if (!file) return

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ]

    if (!allowedTypes.includes(file.type)) {
      setError('Only JPG, JPEG, PNG and WEBP images are allowed.')
      e.target.value = ''
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Image size must not exceed 2 MB.')
      e.target.value = ''
      return
    }

    setSelectedImage(file)
    setPreview(URL.createObjectURL(file))
  }

  // Upload profile image to Cloudinary
  const handleImageUpload = async () => {
    if (!selectedImage) {
      setError('Please select an image first.')
      return
    }

    setUploading(true)
    setError('')
    setSuccess('')

    try {
      const formData = new FormData()

      formData.append('profileImage', selectedImage)

      const response = await API.post(
        '/auth/profile/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      const uploadedImage = response.data.profileImage

      setProfileImage(uploadedImage)

      setSelectedImage(null)
      setPreview('')

      setSuccess('Profile image uploaded successfully!')

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to upload profile image.'
      )
    } finally {
      setUploading(false)
    }
  }

  // Delete profile image
  const handleImageDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your profile image?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await API.delete('/auth/profile/delete-image')

      setProfileImage({
        secure_url: '',
        public_id: ''
      })

      setSelectedImage(null)
      setPreview('')

      setSuccess('Profile image deleted successfully!')

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to delete profile image.'
      )
    }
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
        name: updatedUser.name || '',
        email: updatedUser.email || ''
      })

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

        {/* Profile Image Settings */}
        <div className="bg-white p-8 rounded-2xl shadow-md mb-8">

          <h2 className="text-xl font-bold text-[#455230] mb-2">
            Profile Picture
          </h2>

          <p className="text-gray-500 mb-6">
            Upload or change your account profile picture.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">

            {/* Image Preview */}
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#9BA685] flex items-center justify-center bg-[#EBE8D8]">

              {preview || profileImage.secure_url ? (
                <img
                  src={preview || profileImage.secure_url}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl font-bold text-[#637545]">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </span>
              )}

            </div>

            {/* Upload Controls */}
            <div className="flex flex-col gap-3 w-full">

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={handleImageChange}
                className="w-full text-sm text-gray-600"
              />

              <p className="text-xs text-gray-500">
                JPG, JPEG, PNG or WEBP. Maximum size: 2 MB.
              </p>

              <div className="flex flex-wrap gap-3">

                <button
                  type="button"
                  onClick={handleImageUpload}
                  disabled={!selectedImage || uploading}
                  className="bg-[#637545] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#455230] disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Upload Image'}
                </button>

                {profileImage.secure_url && (
                  <button
                    type="button"
                    onClick={handleImageDelete}
                    className="bg-red-500 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-600"
                  >
                    Delete Image
                  </button>
                )}

              </div>

            </div>

          </div>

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

        {/* Error and Success Messages */}
        {error && (
          <p className="text-red-600 mt-6 font-medium">
            {error}
          </p>
        )}

        {success && (
          <p className="text-green-700 mt-6 font-medium">
            {success}
          </p>
        )}

      </div>

    </div>
  )
}

export default Settings;