import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

function Services() {

  const services = [
    {
      number: "01",
      title: "Buy Luxury Properties",
      description:
        "Discover premium residential and commercial properties across Ludhiana with expert guidance and trusted assistance.",
      image: "/buing.jpg",
    },

    {
      number: "02",
      title: "Sell Your Property",
      description:
        "Showcase your property to serious buyers through our premium digital-first real estate platform.",
      image: "/selling.jpg",
    },

    {
      number: "03",
      title: "Interior Designing",
      description:
        "Transform spaces with elegant modern interiors designed to reflect luxury, comfort and sophistication. We provide high quality nd future oriented interior designing servies.",
      image: "/interior.jpg",
    },

    {
      number: "04",
      title: "Civil Construction",
      description:
        "From planning to execution, we deliver professional construction solutions with modern architectural standards. We have experienced staff that will help in building your dream home.",
      image: "/civil.jpg",
    },
  ];

  return (
    <>

      {/* SEO */}
      <Helmet>

        <title>
          Luxury Real Estate Services In Ludhiana | Luxury Property Mart
        </title>

        <meta
          name="description"
          content="Explore luxury real estate services in Ludhiana including buying properties, selling properties, interior designing, and civil construction with Luxury Property Mart."
        />

        <meta
          name="keywords"
          content="real estate services Ludhiana, luxury properties Ludhiana, interior designing Ludhiana, civil construction Ludhiana, buy property Ludhiana, sell property Ludhiana"
        />

        <meta
          property="og:title"
          content="Luxury Real Estate Services | Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Premium property, construction, and interior design services crafted for modern luxury living in Ludhiana."
        />

        <meta
          property="og:image"
          content="https://luxurypropertymart.in/og-image.png"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:url"
          content="https://luxurypropertymart.in/services"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/services"
        />

      </Helmet>

      <div className="bg-black text-white overflow-hidden">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center overflow-hidden">

          {/* Background */}
          <div className="absolute inset-0">

            <motion.img
              src="/property2.jpg"
              alt="Luxury Real Estate Services In Ludhiana"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1.2 }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/75"></div>

            <div className="absolute inset-0 bg-gradient-to-tr from-[#D4A017]/10 via-transparent to-transparent"></div>

          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24">

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[#D4A017] uppercase tracking-[5px] text-sm"
            >
              Our Services
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="mt-8 text-6xl md:text-8xl lg:text-[110px] font-bold leading-[0.9] tracking-[-4px]"
            >
              Complete
              <br />
              Luxury Real Estate
              <br />
              Solutions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4 }}
              className="mt-10 text-gray-300 text-lg md:text-2xl max-w-3xl leading-relaxed"
            >
              Premium property, construction and interior design services crafted for modern luxury living.
            </motion.p>

          </div>

        </section>

        {/* SERVICES */}
        <section className="bg-[#0d0d0d] py-24 md:py-36">

          <div className="max-w-7xl mx-auto px-6 space-y-32">

            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >

                {/* IMAGE */}
                <div className="relative group overflow-hidden rounded-[40px]">

                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[500px] object-cover group-hover:scale-110 transition duration-[2000ms]"
                  />

                  <div className="absolute inset-0 bg-black/30"></div>

                  {/* Huge Number */}
                  <div className="absolute top-6 right-8 text-white/10 text-8xl md:text-9xl font-bold">
                    {service.number}
                  </div>

                </div>

                {/* CONTENT */}
                <div>

                  <p className="text-[#D4A017] uppercase tracking-[5px] text-sm">
                    Premium Service
                  </p>

                  <h2 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
                    {service.title}
                  </h2>

                  <div className="mt-8 w-24 h-[2px] bg-[#D4A017]"></div>

                  <p className="mt-10 text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
                    {service.description}
                  </p>

                

                </div>

              </motion.div>
            ))}

          </div>

        </section>

        {/* ENDING SECTION */}
        <section className="bg-black py-24 md:py-32">

          <div className="max-w-5xl mx-auto px-6 text-center">

            <motion.p
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-[#D4A017] uppercase tracking-[5px] text-sm"
            >
              Luxury Expertise
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
              className="mt-8 text-5xl md:text-7xl font-bold leading-tight"
            >
              Building Premium
              <br />
              Real Estate Experiences.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4 }}
              viewport={{ once: true }}
              className="mt-10 text-gray-400 text-lg md:text-2xl leading-relaxed"
            >
              From luxury properties to interiors and construction —
              we create modern experiences designed around elegance and trust.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6 }}
              viewport={{ once: true }}
              className="mt-12 flex justify-center"
            >

              <div className="w-24 h-[2px] bg-[#D4A017]"></div>

            </motion.div>

          </div>

        </section>

      </div>

    </>
  );
}

export default Services;