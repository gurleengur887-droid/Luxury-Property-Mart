import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const images = [
  "/property1.jpg",
  "/property2.jpg",
  "/property3.jpg",
];

function HeroSection() {

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);

  }, []);
useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  if (params.get("scroll") === "areas") {
    setTimeout(() => {
      const section = document.getElementById("areas");

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
        });
      }
    }, 300);
  }
}, []);
  return (

    <>
      {/* SEO */}
      <Helmet>

        <title>
          Luxury Property Mart | Buy & Sell Properties in Ludhiana
        </title>

        <meta
          name="description"
          content="Luxury Property Mart helps you buy, sell, and list premium properties in Ludhiana. Explore luxury villas, flats, homes, and real estate investment opportunities."
        />

        <meta
          name="keywords"
          content="Luxury Property Mart, property dealer in Ludhiana, buy property in Ludhiana, sell property in Ludhiana, luxury homes Ludhiana, villas in Ludhiana, flats in Ludhiana, real estate consultant Ludhiana"
        />

        <meta
          property="og:title"
          content="Luxury Property Mart | Premium Real Estate in Ludhiana"
        />

        <meta
          property="og:description"
          content="Explore premium properties, luxury villas, flats, and investment opportunities with Luxury Property Mart."
        />

        <meta property="og:type" content="website" />

        <meta property="og:image" content="/property1.jpg" />

        <meta property="og:url" content="https://luxurypropertymart.in/" />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/"
        />

      </Helmet>

      <section className="relative h-screen overflow-hidden">

        {/* Background Slider */}
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="Luxury Property in Ludhiana"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1000ms] ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">

            <div className="max-w-3xl pt-12 sm:pt-16 md:pt-0">

              {/* Small Tag */}
              <p className="text-yellow-400 tracking-[4px] sm:tracking-[5px] uppercase text-xs sm:text-sm mb-5 sm:mb-6">
                Luxury Real Estate
              </p>

              {/* Main Heading */}
              <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Find Your
                <br />
                Dream Property
              </h1>

              {/* Description */}
              <p className="mt-6 sm:mt-8 text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Buy, sell and build premium properties with complete professional assistance and trusted expertise in Ludhiana.
              </p>

              {/* Buttons */}
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-5">

                <a href="#areas" className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium transition duration-300">
                  Explore Properties
                </a>

                <Link
                  to="/contact"
                  className="border border-white text-white hover:bg-white hover:text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium transition duration-300"
                >
                  Contact Us
                </Link> 

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/70 to-transparent"></div>

        {/* Floating Contact Dock */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-5">

          {/* Call */}
          <a
            href="tel:+91 70200-00275"
            aria-label="Call Luxury Property Mart"
            className="group relative flex items-center justify-center"
          >

            {/* Glow */}
            <div className="absolute w-16 h-16 rounded-full bg-[#D4A017]/30 blur-xl group-hover:scale-150 transition duration-500"></div>

            {/* Button */}
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-black/70 text-[#D4A017] shadow-[0_10px_40px_rgba(212,160,23,0.35)] backdrop-blur-xl border border-[#D4A017]/30 hover:scale-110 transition duration-300 animate-[float_3.5s_ease-in-out_infinite]">

              <Phone size={28} />

            </div>

            {/* Label */}
            <span className="absolute right-20 opacity-0 group-hover:opacity-100 group-hover:right-24 transition-all duration-500 bg-black/80 backdrop-blur-xl text-white px-5 py-3 rounded-full whitespace-nowrap text-sm tracking-wide border border-white/10">
              Call Now
            </span>

          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/917020000275"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="group relative flex items-center justify-center"
          >

            {/* Glow */}
            <div className="absolute w-16 h-16 rounded-full bg-[#25D366]/30 blur-xl group-hover:scale-150 transition duration-500"></div>

            {/* Button */}
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_rgba(37,211,102,0.45)] backdrop-blur-xl border border-white/10 hover:scale-110 transition duration-300 animate-[float_3s_ease-in-out_infinite]">

              <FaWhatsapp size={32} />

            </div>

            {/* Label */}
            <span className="absolute right-20 opacity-0 group-hover:opacity-100 group-hover:right-24 transition-all duration-500 bg-black/80 backdrop-blur-xl text-white px-5 py-3 rounded-full whitespace-nowrap text-sm tracking-wide border border-white/10">
              WhatsApp Us
            </span>

          </a>

        </div>

      </section>
    </>
  );
}

export default HeroSection;