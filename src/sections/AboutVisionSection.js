import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Helmet } from "react-helmet";

function AboutVisionSection() {

  const stats = [
    {
      number: 500,
      suffix: "+",
      label: "Premium Properties",
    },

    {
      number: 120,
      suffix: "+",
      label: "Happy Clients",
    },

    {
      number: 10,
      suffix: "+",
      label: "Years Experience",
    },
  ];

  return (
    <>

      {/* SEO */}
      <Helmet>

        <title>
          About Luxury Property Mart | Luxury Real Estate In Ludhiana
        </title>

        <meta
          name="description"
          content="Learn about Luxury Property Mart, a trusted luxury real estate platform in Ludhiana offering premium properties, construction, and modern real estate solutions."
        />

        <meta
          name="keywords"
          content="about Luxury Property Mart, luxury real estate Ludhiana, property dealer Ludhiana, premium properties Ludhiana, luxury homes Ludhiana, real estate consultant Ludhiana"
        />

        <meta
          property="og:title"
          content="About Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Discover Luxury Property Mart — redefining luxury real estate experiences in Ludhiana."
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
          content="https://luxurypropertymart.in/about"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/about"
        />

      </Helmet>

      <div className="bg-black text-white overflow-hidden">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center">

          {/* Background */}
          <div className="absolute inset-0 overflow-hidden">

            <motion.img
              src="/property2.jpg"
              alt="Luxury Real Estate in Ludhiana"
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

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/65"></div>

            {/* Gold Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D4A017]/10 via-transparent to-transparent"></div>

          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32">

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[#D4A017] uppercase tracking-[5px] text-sm"
            >
              About Us
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="mt-8 text-6xl md:text-8xl lg:text-[120px] font-bold leading-[0.9] tracking-[-4px]"
            >
              Building
              <br />
              Luxury
              <br />
              Experiences.
            </motion.h1>

            {/* Luxury Divider */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4 }}
              className="mt-12 flex items-center gap-6"
            >

              <div className="w-20 h-[2px] bg-[#D4A017]"></div>

              <p className="text-gray-300 uppercase tracking-[4px] text-sm md:text-base">
                Luxury Real Estate In Ludhiana
              </p>

            </motion.div>

          </div>

        </section>

        {/* STORY SECTION */}
        <section className="bg-[#0d0d0d] py-24 md:py-36">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid lg:grid-cols-2 gap-20 items-center">

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >

                <img
                  src="/buing.jpg"
                  alt="Luxury Interior Design and Real Estate"
                  className="w-full h-[650px] object-cover rounded-[40px]"
                />

              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >

                <p className="text-[#D4A017] uppercase tracking-[5px] text-sm">
                  Our Story
                </p>

                <h2 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
                  Luxury Real Estate
                  <br />
                  Reimagined.
                </h2>

                <p className="mt-10 text-gray-400 text-lg md:text-xl leading-relaxed">
                  Luxury Property Mart provides premium real estate,
                  construction and interior design solutions across Ludhiana.
                  We focus on creating exceptional experiences with trust,
                  professionalism and modern expertise.
                </p>

                <button className="mt-10 bg-[#D4A017] hover:bg-[#b98b12] text-black px-8 py-4 rounded-full font-medium transition duration-300">
                  Explore Properties
                </button>

              </motion.div>

            </div>

          </div>

        </section>

        {/* MISSION VISION */}
        <section className="bg-[#f8f8f6] text-black py-24 md:py-36">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid md:grid-cols-2 gap-10">

              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-[40px] p-10 md:p-14 shadow-xl hover:-translate-y-4 hover:rotate-[-1deg] hover:shadow-[0_35px_80px_rgba(0,0,0,0.15)] transition-all duration-700 cursor-pointer border border-transparent hover:border-[#D4A017]/30"
              >

                <p className="text-[#D4A017] uppercase tracking-[4px] text-sm">
                  Our Mission
                </p>

                <h3 className="mt-6 text-4xl font-bold">
                  Delivering Excellence.
                </h3>

                <div className="mt-6 w-16 h-[2px] bg-[#D4A017] group-hover:w-28 transition-all duration-700"></div>

                <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                  To provide premium real estate services in Ludhiana with complete transparency and professionalism.
                </p>

              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="group bg-black text-white rounded-[40px] p-10 md:p-14 hover:-translate-y-4 hover:rotate-[1deg] hover:bg-[#111] hover:shadow-[0_35px_80px_rgba(0,0,0,0.5)] transition-all duration-700 cursor-pointer border border-white/10 hover:border-[#D4A017]/40"
              >

                <p className="text-[#D4A017] uppercase tracking-[4px] text-sm">
                  Our Vision
                </p>

                <h3 className="mt-6 text-4xl font-bold">
                  Defining Luxury Living.
                </h3>

                <div className="mt-6 w-16 h-[2px] bg-[#D4A017] group-hover:w-28 transition-all duration-700"></div>

                <p className="mt-6 text-gray-400 text-lg leading-relaxed">
                  To become Ludhiana’s most trusted luxury real estate and property development brand.
                </p>

              </motion.div>

            </div>

          </div>

        </section>

        {/* STATS */}
        <section className="bg-black py-24">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    delay: index * 0.2,
                  }}
                  viewport={{ once: true }}
                  className="border border-white/10 rounded-[40px] p-12 text-center bg-white/[0.03]"
                >

                  <h3 className="text-[#D4A017] text-6xl font-bold">

                    <CountUp
                      end={stat.number}
                      duration={3}
                      enableScrollSpy
                      scrollSpyOnce
                    />

                    {stat.suffix}

                  </h3>

                  <p className="mt-5 text-gray-300 text-xl">
                    {stat.label}
                  </p>

                </motion.div>
              ))}

            </div>

          </div>

        </section>

      </div>
    </>
  );
}

export default AboutVisionSection;