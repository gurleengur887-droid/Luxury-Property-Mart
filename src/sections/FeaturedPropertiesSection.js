import { BedDouble, Bath, MapPin } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import { useEffect, useState } from "react";


import { supabase } from "../supabaseClient";

import "swiper/css";

function FeaturedProperties() {

  const [properties, setProperties] = useState([]);

  // FETCH APPROVED PROPERTIES
  useEffect(() => {

    const fetchProperties = async () => {

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("approved", true)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setProperties(data);
      }
    };

    fetchProperties();

  }, []);

  return (
    <>

      

      <section className="bg-black py-24 md:py-32 overflow-hidden">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">

            <div>

              <p className="text-[#D4A017] uppercase tracking-[5px] text-sm font-semibold">
                Featured Properties
              </p>

              <h2 className="mt-5 text-4xl md:text-6xl font-bold text-white leading-tight">
                Discover Premium
                <br />
                Properties
              </h2>

            </div>

            <button className="border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition duration-300 w-fit">
              View All Properties
            </button>

          </div>

          {/* EMPTY STATE */}
          {properties.length === 0 && (

            <div className="mt-24 text-center">

              <div className="bg-white/[0.03] border border-white/10 rounded-[40px] p-16">

                <p className="text-[#D4A017] uppercase tracking-[4px] text-sm">
                  Coming Soon
                </p>

                <h3 className="mt-5 text-3xl md:text-5xl font-bold text-white">
                  Premium Properties
                  <br />
                  Will Appear Here
                </h3>

              </div>

            </div>
          )}

          {/* Slider */}
          {properties.length > 0 && (

            <div className="mt-24">

              <Swiper
                modules={[Autoplay]}
                spaceBetween={40}
                slidesPerView={1.1}
                loop={true}
                speed={1400}
                grabCursor={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  640: {
                    slidesPerView: 1.2,
                  },

                  768: {
                    slidesPerView: 2,
                  },

                  1024: {
                    slidesPerView: 2.6,
                  },

                  1280: {
                    slidesPerView: 3,
                  },
                }}
              >

                {properties.map((property) => (
                  <SwiperSlide key={property.id}>

                    <div className="group bg-white/5 border border-white/10 rounded-[36px] overflow-hidden hover:border-[#D4A017]/40 transition duration-500 hover:-translate-y-2">

                      {/* Image */}
                      <div className="overflow-hidden">

                        <img
                          src={property.image_url}
                          alt={`${property.property_type} in ${property.location}`}
                          className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-700"
                        />

                      </div>

                      {/* Content */}
                      <div className="p-8 md:p-9">

                        {/* Price */}
                        <h3 className="text-[#D4A017] text-3xl font-bold">
                          {property.price}
                        </h3>

                        {/* Title */}
                        <h4 className="mt-4 text-white text-2xl font-semibold leading-snug">
                          {property.property_type}
                        </h4>

                        {/* Location */}
                        <div className="mt-5 flex items-center gap-2 text-gray-400">

                          <MapPin size={18} />

                          <span>{property.location}</span>

                        </div>

                        {/* Features */}
                        <div className="mt-8 flex items-center gap-8 text-gray-300">

                          <div className="flex items-center gap-2">
                            <BedDouble size={20} />
                            <span>Luxury</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Bath size={20} />
                            <span>Premium</span>
                          </div>

                        </div>

                        {/* Button */}
                        <button
                          aria-label={`Contact dealer for ${property.property_type}`}
                          className="mt-10 w-full bg-[#D4A017] hover:bg-[#b98b12] text-black py-4 rounded-full font-medium transition duration-300"
                        >
                          Contact Dealer
                        </button>

                      </div>

                    </div>

                  </SwiperSlide>
                ))}

              </Swiper>

            </div>
          )}

        </div>

      </section>

    </>
  );
}

export default FeaturedProperties;