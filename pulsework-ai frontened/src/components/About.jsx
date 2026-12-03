function About() {
  return (
    <section
      id="about"
      className="px-8 md:px-16 py-24 bg-[#EBE8D8]"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT VISUAL */}

        <div className="relative">

          <div className="bg-[#9BA685]/30 rounded-[40px] p-12 min-h-[420px] flex items-center justify-center">

            <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-[#9BA685] to-[#455230] flex items-center justify-center shadow-2xl">

              <div className="absolute inset-5 rounded-full border border-[#EBE8D8]/50"></div>

              <div className="text-center text-[#EBE8D8]">

                <h2 className="text-7xl font-bold">P</h2>

                <p className="text-sm tracking-[5px] mt-2">
                  PULSEWORK
                </p>

              </div>

            </div>

            {/* FLOATING CARD */}

            <div className="absolute top-10 right-3 bg-[#EBE8D8] p-5 rounded-2xl shadow-xl">

              <p className="text-[#455230] font-bold text-lg">
                Think Smart.
              </p>

              <p className="text-[#637545] text-sm">
                Build Better.
              </p>

            </div>

            <div className="absolute bottom-10 left-3 bg-[#455230] text-[#EBE8D8] px-6 py-4 rounded-2xl shadow-xl">

              <p className="text-sm">
                Powered by
              </p>

              <p className="font-bold">
                Innovation ✦
              </p>

            </div>

          </div>

        </div>


        {/* RIGHT CONTENT */}

        <div>

          <span className="text-[#637545] font-bold tracking-widest text-sm">
            ABOUT US
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#455230] mt-5 mb-7 leading-tight">

            Building a
            <span className="text-[#637545]"> Smarter </span>
            Tomorrow.

          </h2>

          <p className="text-[#637545] leading-8 text-lg mb-6">

            PulseWork AI represents the intersection of
            intelligent technology and innovative thinking.
            We aim to transform ideas into meaningful digital
            solutions through the power of Artificial Intelligence.

          </p>

          <p className="text-[#637545] leading-8 mb-9">

            Our focus is on creating smarter experiences,
            simplifying complex workflows and exploring
            new possibilities with emerging technologies.

          </p>


          {/* MISSION AND VISION */}

          <div className="grid grid-cols-2 gap-5 mb-9">

            <div className="bg-[#9BA685]/30 p-5 rounded-2xl">

              <h3 className="text-[#455230] font-bold text-lg mb-3">
                Our Mission
              </h3>

              <p className="text-[#637545] text-sm leading-6">
                To make technology more intelligent,
                accessible and impactful.
              </p>

            </div>


            <div className="bg-[#9BA685]/30 p-5 rounded-2xl">

              <h3 className="text-[#455230] font-bold text-lg mb-3">
                Our Vision
              </h3>

              <p className="text-[#637545] text-sm leading-6">
                To shape a future driven by
                innovation and intelligence.
              </p>

            </div>

          </div>


          <a
            href="#services"
            className="inline-block bg-gradient-to-r from-[#637545] to-[#455230] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Learn More →
          </a>

        </div>

      </div>

    </section>
  )
}

export default About