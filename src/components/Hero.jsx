function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] px-8 md:px-16 py-16 flex items-center overflow-hidden"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">

        {/* LEFT CONTENT */}

        <div>

          <div className="inline-flex items-center gap-2 bg-[#9BA685]/30 text-[#455230] px-5 py-2 rounded-full text-sm font-semibold mb-7">

            <span className="w-2 h-2 bg-[#637545] rounded-full animate-pulse"></span>

            THE FUTURE OF INTELLIGENCE

          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#455230] leading-tight mb-7">
            Think Beyond.
            <br />
            <span className="text-[#637545]">
              Create Smarter.
            </span>
          </h1>

          <p className="text-[#637545] text-lg leading-8 max-w-lg mb-9">
            Transform possibilities into intelligent solutions.
            Discover how PulseWork AI brings innovation,
            creativity and technology together to shape a smarter future.
          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-5">

            <a
              href="#services"
              className="bg-gradient-to-r from-[#637545] to-[#455230] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Explore Solutions →
            </a>

            <a
              href="#about"
              className="border-2 border-[#637545] text-[#455230] px-8 py-4 rounded-full font-semibold hover:bg-[#637545] hover:text-white transition-all duration-300"
            >
              Discover More
            </a>

          </div>

          {/* INFORMATION */}

          <div className="flex gap-10 mt-14">

            <div>
              <h3 className="text-2xl font-bold text-[#455230]">AI</h3>
              <p className="text-sm text-[#637545]">Driven Innovation</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#455230]">Smart</h3>
              <p className="text-sm text-[#637545]">Technology</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#455230]">Future</h3>
              <p className="text-sm text-[#637545]">Focused</p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE AI VISUAL */}

        <div className="relative flex justify-center items-center min-h-[420px]">

          <div className="absolute w-80 h-80 md:w-[420px] md:h-[420px] bg-[#9BA685]/30 rounded-full blur-2xl"></div>

          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border border-[#9BA685] flex items-center justify-center">

            <div className="absolute inset-5 rounded-full border border-[#637545]/40"></div>

            <div
              className="absolute inset-12 rounded-full border border-dashed border-[#637545]/50 animate-spin"
              style={{ animationDuration: '25s' }}
            ></div>

            {/* CENTER DESIGN */}

            <div className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-gradient-to-br from-[#9BA685] via-[#637545] to-[#455230] flex items-center justify-center shadow-2xl">

              <div className="text-center text-[#EBE8D8]">

                <div className="text-6xl font-bold">P</div>

                <p className="text-xs tracking-[5px] mt-2">
                  PULSE AI
                </p>

              </div>

            </div>

            {/* FLOATING ELEMENTS */}

            <div className="absolute top-8 right-2 bg-[#EBE8D8] shadow-xl rounded-2xl px-5 py-4 animate-bounce">

              <span className="text-[#637545] text-2xl">✦</span>

              <p className="text-[#455230] font-semibold text-sm">
                AI Innovation
              </p>

            </div>

            <div className="absolute bottom-10 -left-8 bg-[#EBE8D8] shadow-xl rounded-2xl px-5 py-4">

              <p className="text-[#455230] font-bold">
                Smart Future
              </p>

              <p className="text-[#637545] text-xs">
                Powered by Intelligence
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero