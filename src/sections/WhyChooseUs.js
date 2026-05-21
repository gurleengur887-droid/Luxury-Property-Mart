import { motion } from "framer-motion";
import CountUp from "react-countup";

function WhyChooseUs() {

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


      <section className="bg-black py-28 md:py-36 overflow-hidden">

        <div className="max-w-7xl mx-auto px-6">

          {/* Top Content */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl"
          >

            <p className="text-[#D4A017] uppercase tracking-[5px] text-sm font-semibold">
              Why Choose Us
            </p>

            <h2 className="mt-6 text-5xl md:text-7xl font-bold text-white leading-tight">
              Creating Luxury
              <br />
              Real Estate Experiences
            </h2>

            <p className="mt-10 text-gray-400 text-lg md:text-xl leading-relaxed max-w-3xl">
              We provide premium property buying, selling, interior designing and construction services across Ludhiana with complete professionalism, trust and modern expertise.
            </p>

          </motion.div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10">

            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className="group border border-white/10 bg-white/5 rounded-[40px] p-10 hover:border-[#D4A017]/40 transition duration-500"
              >

                {/* Animated Number */}
                <h3 className="text-[#D4A017] text-5xl md:text-6xl font-bold">

                  <CountUp
                    end={stat.number}
                    duration={3}
                    enableScrollSpy
                    scrollSpyOnce
                  />

                  {stat.suffix}

                </h3>

                {/* Label */}
                <p className="mt-5 text-gray-300 text-xl">
                  {stat.label}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

    </>
  );
}

export default WhyChooseUs;