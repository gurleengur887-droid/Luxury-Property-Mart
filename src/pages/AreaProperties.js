import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BedDouble,
  Bath,
  MapPin,
  Square,
  Phone,
} from "lucide-react";

function AreaProperties() {

  const { areaName } = useParams();

  // AUTO SCROLL TO TOP
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const propertiesData = {

    "model-town": {
      title: "Model Town",
      description:
        "Explore premium luxury villas and elegant modern residences in Model Town.",

      heroImage: "/area_properties/model_prop1.png",

      properties: [
        {
          image: "/area_properties/model_prop1.png",
          title: "Modern Luxury Villa",
          size: "4500 Sq.ft",
          beds: "5 Bedrooms",
          baths: "4 Bathrooms",
          location: "Model Town",
        },

        {
          image: "/area_properties/model_prop2.png",
          title: "Designer Premium Home",
          size: "5200 Sq.ft",
          beds: "6 Bedrooms",
          baths: "5 Bathrooms",
          location: "Model Town",
        },

        {
          image: "/area_properties/model_prop3.png",
          title: "Ultra Luxury Mansion",
          size: "6800 Sq.ft",
          beds: "7 Bedrooms",
          baths: "6 Bathrooms",
          location: "Model Town",
        },

        {
          image: "/area_properties/model_prop4.png",
          title: "Contemporary Residence",
          size: "5000 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Model Town",
        },

        {
          image: "/area_properties/model_prop5.png",
          title: "Elegant Smart Villa",
          size: "6200 Sq.ft",
          beds: "6 Bedrooms",
          baths: "5 Bathrooms",
          location: "Model Town",
        },
      ],
    },

    "sarabha-nagar": {
      title: "Sarabha Nagar",
      description:
        "Discover elite luxury homes and premium modern architecture in Sarabha Nagar.",

      heroImage: "/area_properties/sarabha.png",

      properties: [
        {
          image: "/area_properties/sarabha.png",
          title: "Luxury Urban Residence",
          size: "5200 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Sarabha Nagar",
        },

        {
          image: "/area_properties/sarabha_prop2.jpg",
          title: "Designer Villa",
          size: "6400 Sq.ft",
          beds: "6 Bedrooms",
          baths: "5 Bathrooms",
          location: "Sarabha Nagar",
        },

        {
          image: "/area_properties/sarabha_3.png",
          title: "Premium Family Mansion",
          size: "7100 Sq.ft",
          beds: "7 Bedrooms",
          baths: "6 Bathrooms",
          location: "Sarabha Nagar",
        },
      ],
    },

    "pakhowal-road": {
      title: "Pakhowal Road",
      description:
        "Explore premium villas and luxury residential projects on Pakhowal Road.",

      heroImage: "/area_properties/pakhowal_prop1.png",

      properties: [
        {
          image: "/area_properties/pakhowal_prop1.png",
          title: "Luxury Skyline Apartment",
          size: "3900 Sq.ft",
          beds: "4 Bedrooms",
          baths: "4 Bathrooms",
          location: "Pakhowal Road",
        },

        {
          image: "/area_properties/pakhowal_prop2.png",
          title: "Premium Duplex Villa",
          size: "5800 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Pakhowal Road",
        },

        {
          image: "/area_properties/pakhowal_prop3.png",
          title: "Contemporary Mansion",
          size: "6500 Sq.ft",
          beds: "6 Bedrooms",
          baths: "6 Bathrooms",
          location: "Pakhowal Road",
        },

        {
          image: "/area_properties/pakhowal_prop4.png",
          title: "Luxury Smart Home",
          size: "6000 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Pakhowal Road",
        },
      ],
    },

    "brs-nagar": {
      title: "BRS Nagar",
      description:
        "Premium luxury residences and elegant villas in BRS Nagar.",

      heroImage: "/area_properties/brs_prop1.png",

      properties: [
        {
          image: "/area_properties/brs_prop1.png",
          title: "Luxury Corner Villa",
          size: "4500 Sq.ft",
          beds: "5 Bedrooms",
          baths: "4 Bathrooms",
          location: "BRS Nagar",
        },

        {
          image: "/area_properties/brs_prop2.png",
          title: "Modern Premium Residence",
          size: "5400 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "BRS Nagar",
        },

        {
          image: "/area_properties/brs_prop3.png",
          title: "Elegant Luxury Home",
          size: "6300 Sq.ft",
          beds: "6 Bedrooms",
          baths: "5 Bathrooms",
          location: "BRS Nagar",
        },

        {
          image: "/area_properties/brs_prop4.png",
          title: "Elegant Luxury villa",
          size: "5400 Sq.ft",
          beds: "8 Bedrooms",
          baths: "5 Bathrooms",
          location: "BRS Nagar",
        },

          {
          image: "/area_properties/brs_prop5.png",
          title: "Elegant Luxury villa",
          size: "5400 Sq.ft",
          beds: "8 Bedrooms",
          baths: "5 Bathrooms",
          location: "BRS Nagar",
        },
      ],
    },

    "ferozepur-road": {
      title: "Ferozepur Road",
      description:
        "Luxury apartments and premium modern homes on Ferozepur Road.",

      heroImage: "/area_properties/feroz_prop1.png",

      properties: [
        {
          image: "/area_properties/feroz_prop1.png",
          title: "Luxury Skyline Residence",
          size: "4300 Sq.ft",
          beds: "4 Bedrooms",
          baths: "4 Bathrooms",
          location: "Ferozepur Road",
        },

        {
          image: "/area_properties/feroz_prop2.png",
          title: "Elegant Modern Villa",
          size: "5600 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Ferozepur Road",
        },

        {
          image: "/area_properties/feroz_prop3.png",
          title: "Premium Duplex Mansion",
          size: "6900 Sq.ft",
          beds: "6 Bedrooms",
          baths: "6 Bathrooms",
          location: "Ferozepur Road",
        },

        {
          image: "/area_properties/feroz_prop4.png",
          title: "Premium Duplex Mansion",
          size: "6700 Sq.ft",
          beds: "6 Bedrooms",
          baths: "6 Bathrooms",
          location: "Ferozepur Road",
        },

        {
          image: "/area_properties/feroz_prop5.png",
          title: "Premium Mansion",
          size: "6600 Sq.ft",
          beds: "6 Bedrooms",
          baths: "6 Bathrooms",
          location: "Ferozepur Road",
        },
      ],
    },

    dugri: {
      title: "Dugri",
      description:
        "Beautifully designed premium residences and modern luxury homes in Dugri.",

      heroImage: "/area_properties/dugri_prop1.png",

      properties: [
        {
          image: "/area_properties/dugri_prop1.png",
          title: "Modern Luxury Residence",
          size: "4200 Sq.ft",
          beds: "4 Bedrooms",
          baths: "4 Bathrooms",
          location: "Dugri",
        },

        {
          image: "/area_properties/dugri_prop2.png",
          title: "Premium Smart Villa",
          size: "5300 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Dugri",
        },

        {
          image: "/area_properties/dugri_prop3.png",
          title: "Elegant Family Mansion",
          size: "6500 Sq.ft",
          beds: "6 Bedrooms",
          baths: "6 Bathrooms",
          location: "Dugri",
        },

        {
          image: "/area_properties/dugri_prop4.png",
          title: "Luxury Designer Home",
          size: "5900 Sq.ft",
          beds: "5 Bedrooms",
          baths: "5 Bathrooms",
          location: "Dugri",
        },
      ],
    },
  };

  const area = propertiesData[areaName];

  if (!area) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white text-4xl font-bold">
        Area Not Found
      </div>
    );
  }

  return (
    <section className="bg-black min-h-screen text-white overflow-hidden">

      {/* HERO SECTION */}
      <div className="relative h-[70vh] md:h-[90vh]">

        <img
          src={area.heroImage}
          alt={area.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

        <div className="absolute bottom-10 md:bottom-20 left-0 w-full">

          <div className="max-w-7xl mx-auto px-5 md:px-6">

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[#D4A017] uppercase tracking-[4px] text-xs md:text-sm font-semibold"
            >
              Luxury Properties
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-4 text-4xl sm:text-5xl md:text-8xl font-bold leading-tight"
            >
              {area.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="mt-5 md:mt-8 max-w-3xl text-sm sm:text-base md:text-xl text-gray-300 leading-relaxed"
            >
              {area.description}
            </motion.p>

          </div>

        </div>

      </div>

      {/* PROPERTY CARDS */}
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-16 md:py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">

          {area.properties.map((property, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group bg-white/[0.03] border border-white/10 rounded-[30px] md:rounded-[40px] overflow-hidden hover:border-[#D4A017]/40 transition duration-700 backdrop-blur-xl"
            >

              {/* IMAGE */}
              <div className="relative overflow-hidden h-[280px] sm:h-[350px] md:h-[400px]">

                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-[2500ms]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>

              </div>

              {/* CONTENT */}
              <div className="p-6 md:p-8">

                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                  {property.title}
                </h2>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div className="flex items-center gap-3 text-gray-300">
                    <Square size={18} className="text-[#D4A017]" />
                    <span className="text-sm md:text-base">
                      {property.size}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <BedDouble size={18} className="text-[#D4A017]" />
                    <span className="text-sm md:text-base">
                      {property.beds}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <Bath size={18} className="text-[#D4A017]" />
                    <span className="text-sm md:text-base">
                      {property.baths}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <MapPin size={18} className="text-[#D4A017]" />
                    <span className="text-sm md:text-base">
                      {property.location}
                    </span>
                  </div>

                </div>

                {/* CONTACT BUTTON */}
                <a
                  href="tel:+91 7020000275"
                  className="mt-8 md:mt-10 inline-flex items-center gap-3 border border-[#D4A017]/40 px-6 md:px-7 py-3 md:py-4 rounded-full hover:bg-[#D4A017] hover:text-black transition duration-500 text-sm md:text-base"
                >

                  <Phone size={18} />

                  Contact Now

                </a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default AreaProperties;