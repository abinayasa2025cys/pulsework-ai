function Footer() {
  return (
    <footer className="bg-[#455230] text-[#EBE8D8] px-8 md:px-16 pt-16 pb-8">

      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-[#9BA685]/40">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              PULSEWORK<span className="text-[#9BA685]">_AI</span>
            </h2>

            <p className="text-[#EBE8D8]/70 leading-7 max-w-sm">
              Empowering the future through intelligent technology,
              creative thinking and innovative AI solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3 text-[#EBE8D8]/70">
              <a href="#home" className="hover:text-white transition">Home</a>
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#services" className="hover:text-white transition">Solutions</a>
              <a href="#features" className="hover:text-white transition">Features</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-5">Let's Connect</h3>

            <p className="text-[#EBE8D8]/70 mb-4">
              Have an idea? Let's make it happen.
            </p>

            <a
              href="mailto:hello@pulsework.ai"
              className="inline-block bg-[#637545] px-6 py-3 rounded-full font-semibold hover:bg-[#9BA685] transition"
            >
              Contact Us ↗
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-sm text-[#EBE8D8]/60">

          <p>
            © {new Date().getFullYear()} PULSEWORK_AI. All rights reserved.
          </p>

          <p>
            Designed with intelligence & creativity.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer