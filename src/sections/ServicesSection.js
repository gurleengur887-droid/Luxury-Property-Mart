import {
  Building2,
  BadgeDollarSign,
  PencilRuler,
  Hammer,
} from "lucide-react";



function ServicesSection() {

  const services = [
    {
      icon: <Building2 size={40} />,
      title: "Buy Property",
      description:
        "Explore premium residential and commercial properties with trusted guidance.",
    },

    {
      icon: <BadgeDollarSign size={40} />,
      title: "Sell Property",
      description:
        "List and sell your property with complete professional assistance.",
    },

    {
      icon: <PencilRuler size={40} />,
      title: "Interior Designing",
      description:
        "Transform your spaces with elegant and modern interior solutions.",
    },

    {
      icon: <Hammer size={40} />,
      title: "Civil Engineering",
      description:
        "Build your dream home with expert construction and planning services.",
    },
  ];

  return (
    <>

      

      <section className="bg-[#0a0a0a] py-24 md:py-32">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto">

            <p className="text-yellow-500 uppercase tracking-[5px] text-sm font-semibold">
              Our Services
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-bold text-white leading-tight">
              Complete Luxury
              <br />
              Real Estate Solutions
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              From buying and selling properties to interior designing and construction —
              we provide complete premium real estate solutions.
            </p>

          </div>

          {/* Cards */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:border-yellow-500/40 hover:-translate-y-2 transition duration-500"
              >

                {/* Icon */}
                <div className="text-yellow-500 mb-8">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-5 text-gray-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom Line */}
                <div className="mt-8 w-12 h-[2px] bg-yellow-500 group-hover:w-24 transition-all duration-500"></div>

              </div>
            ))}

          </div>

        </div>

      </section>

    </>
  );
}

export default ServicesSection;