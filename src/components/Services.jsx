function Services() {

  const services = [
    {
      number: "01",
      icon: "✳",
      title: "AI Innovation",
      description:
        "Transform creative ideas into intelligent solutions using the power of Artificial Intelligence.",
      tag: "Intelligent Technology"
    },

    {
      number: "02",
      icon: "⌘",
      title: "Smart Automation",
      description:
        "Simplify repetitive processes, improve efficiency and create smarter digital workflows.",
      tag: "Workflow Excellence"
    },

    {
      number: "03",
      icon: "◈",
      title: "Data Intelligence",
      description:
        "Turn complex information into meaningful insights that support smarter decisions.",
      tag: "Insight Driven"
    }
  ]

  return (
    <section
      id="services"
      className="px-8 md:px-16 py-24 bg-[#9BA685]/20"
    >

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}

        <div className="text-center mb-16">

          <span className="text-[#637545] font-bold tracking-[4px] text-sm">
            WHAT WE OFFER
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#455230] mt-5 mb-5">
            Solutions That <span className="text-[#637545]">Inspire.</span>
          </h2>

          <p className="text-[#637545] max-w-2xl mx-auto leading-7">
            Discover innovative technologies designed to make
            everyday processes smarter, simpler and more efficient.
          </p>

        </div>


        {/* SERVICE CARDS */}

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="group bg-[#EBE8D8] p-9 rounded-[30px] border border-[#9BA685]/50 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >

              {/* CARD TOP */}

              <div className="flex justify-between items-center mb-12">

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#9BA685] to-[#637545] flex items-center justify-center text-[#EBE8D8] text-3xl shadow-lg">

                  {service.icon}

                </div>

                <span className="text-[#9BA685] font-bold text-lg">
                  {service.number}
                </span>

              </div>


              {/* CARD CONTENT */}

              <h3 className="text-2xl font-bold text-[#455230] mb-4">

                {service.title}

              </h3>

              <p className="text-[#637545] leading-7 mb-8">

                {service.description}

              </p>


              {/* CARD BOTTOM */}

              <div className="flex justify-between items-center border-t border-[#9BA685]/50 pt-6">

                <span className="text-xs font-semibold text-[#637545]">

                  {service.tag}

                </span>

                <a
                  href="#contact"
                  className="w-11 h-11 rounded-full bg-gradient-to-r from-[#637545] to-[#455230] text-white flex items-center justify-center group-hover:rotate-45 transition-all duration-300"
                >
                  ↗
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Services