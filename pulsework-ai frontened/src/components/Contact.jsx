import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you, ${formData.name}! Your message has been received.`)

    setFormData({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <section id="contact" className="px-8 md:px-16 py-24 bg-[#9BA685]/20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">

        <div>
          <span className="text-[#637545] font-bold tracking-[4px] text-sm">
            GET IN TOUCH
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#455230] mt-5 mb-6">
            Let's Create Something
            <span className="text-[#637545]"> Intelligent.</span>
          </h2>

          <p className="text-[#637545] leading-7 max-w-lg">
            Have an idea or want to explore the possibilities of AI?
            We'd love to hear from you. Send us a message and let's
            build something meaningful together.
          </p>

          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#637545] text-white flex items-center justify-center text-xl">
                ✉
              </div>
              <div>
                <h3 className="font-bold text-[#455230]">Email</h3>
                <p className="text-[#637545]">hello@pulsework.ai</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#637545] text-white flex items-center justify-center text-xl">
                ◉
              </div>
              <div>
                <h3 className="font-bold text-[#455230]">Connect</h3>
                <p className="text-[#637545]">Let's build the future together</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#EBE8D8] p-8 md:p-10 rounded-[30px] shadow-xl border border-[#9BA685]/40"
        >
          <h3 className="text-2xl font-bold text-[#455230] mb-8">
            Send a Message
          </h3>

          <div className="mb-6">
            <label className="block text-[#455230] font-semibold mb-2">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full p-4 rounded-xl bg-white/60 border border-[#9BA685] outline-none focus:ring-2 focus:ring-[#637545]"
            />
          </div>

          <div className="mb-6">
            <label className="block text-[#455230] font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full p-4 rounded-xl bg-white/60 border border-[#9BA685] outline-none focus:ring-2 focus:ring-[#637545]"
            />
          </div>

          <div className="mb-8">
            <label className="block text-[#455230] font-semibold mb-2">
              Your Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your idea..."
              rows="4"
              required
              className="w-full p-4 rounded-xl bg-white/60 border border-[#9BA685] outline-none focus:ring-2 focus:ring-[#637545] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-gradient-to-r from-[#637545] to-[#455230] text-white font-bold hover:scale-[1.02] transition-all duration-300"
          >
            Send Message ↗
          </button>
        </form>

      </div>
    </section>
  )
}

export default Contact