import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-12 py-6 bg-[#EBE8D8]">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#455230] flex items-center justify-center">
          <span className="text-[#EBE8D8] text-2xl font-bold">
            P
          </span>
        </div>

        <h1 className="text-2xl font-bold text-[#455230]">
          PULSEWORK<span className="text-[#637545]">_AI</span>
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-9 text-[#455230] font-medium">

        <a href="#home" className="hover:text-[#9BA685] transition">Home</a>

        <a href="#about" className="hover:text-[#9BA685] transition">About</a>

        <a href="#services" className="hover:text-[#9BA685] transition">Solutions</a>

        <a href="#features" className="hover:text-[#9BA685] transition">Features</a>

        <a href="#contact" className="hover:text-[#9BA685] transition">Contact</a>

      </div>

      {/* Get Started Button */}
      <Link
        to="/login"
        className="bg-gradient-to-r from-[#637545] to-[#455230] text-white px-7 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
      >
        Get Started ↗
      </Link>

    </nav>
  )
}

export default Navbar;