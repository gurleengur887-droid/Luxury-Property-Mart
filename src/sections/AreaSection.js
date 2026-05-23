import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function AreaSection() {
  const areas = [
    {
      name: "Model Town",
      slug: "model-town",
      properties: "120+ Properties",
      image: "/property1.jpg",
      height: "h-[500px]",
    },

    {
      name: "Sarabha Nagar",
      slug: "sarabha-nagar",
      properties: "85+ Properties",
      image: "/property2.jpg",
      height: "h-[380px]",
    },

    {
      name: "Pakhowal Road",
      slug: "pakhowal-road",
      properties: "150+ Properties",
      image: "/property3.jpg",
      height: "h-[450px]",
    },

    {
      name: "BRS Nagar",
      slug: "brs-nagar",
      properties: "95+ Properties",
      image: "/property1.jpg",
      height: "h-[380px]",
    },

    {
      name: "Ferozepur Road",
      slug: "ferozepur-road",
      properties: "110+ Properties",
      image: "/property2.jpg",
      height: "h-[520px]",
    },

    {
      name: "Dugri",
      slug: "dugri",
      properties: "70+ Properties",
      image: "/property3.jpg",
      height: "h-[420px]",
    },
  ];

  return (
    <section id="areas" className="relative bg-[#f8f8f6] py-24 md:py-32 overflow-hidden">
      
      {/* Dramatic Transition Blur */}
      <div className="absolute top-0 left-0 w-full h-[250px] bg-gradient-to-b from-black via-black/70 to-transparent z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl"
        >
          <p className="text-[#D4A017] uppercase tracking-[5px] text-sm font-semibold">
            Explore Areas
          </p>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold text-black leading-tight">
            Discover Premium
            <br />
            Locations In Ludhiana
          </h2>

          <p className="mt-8 text-gray-600 text-lg md:text-xl max-w-3xl leading-relaxed">
            Explore luxury residential and commercial properties across the most premium areas of Ludhiana.
          </p>
        </motion.div>

        {/* Mosaic Layout */}
        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
          
          {areas.map((area, index) => (
            <Link
              key={index}
              to={`/area/${area.slug}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className={`group relative overflow-hidden rounded-[45px] shadow-2xl break-inside-avoid mb-10 ${area.height}`}
              >
                
                {/* Image */}
                <img
                  src={area.image}
                  alt={`${area.name} Luxury Properties In Ludhiana`}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-[2000ms]"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Luxury Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[#D4A017]/10 transition duration-700"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-10">
                  <p className="text-[#D4A017] uppercase tracking-[4px] text-sm">
                    {area.properties}
                  </p>

                  <h3 className="mt-3 text-white text-4xl font-bold leading-tight">
                    {area.name}
                  </h3>
                </div>

              </motion.div>
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

export default AreaSection;