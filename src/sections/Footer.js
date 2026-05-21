import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <>
      {/* Top Blend Transition */}
      <div className="h-40 bg-gradient-to-b from-[#f8f8f6] via-[#2b2b2b] to-black"></div>

      <footer className="bg-black text-white overflow-hidden border-t border-white/10">

        {/* Top Section */}
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">

            {/* BRAND */}
            <div>

              {/* Logo Glow */}
              <div className="group relative w-fit">

                {/* Glow */}
                <div className="absolute inset-0 bg-[#D4A017]/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-700 rounded-full"></div>

                <img
                  src="/logo7.png"
                  alt="Luxury Property Mart"
                  className="relative w-28 object-contain transition duration-500 group-hover:scale-110"
                />

              </div>

              <p className="mt-8 text-gray-400 leading-relaxed text-lg">
                Premium real estate, interior design and construction solutions crafted for modern luxury living in Ludhiana.
              </p>

              {/* Divider */}
              <div className="mt-8 w-20 h-[2px] bg-[#D4A017]"></div>

            </div>

            {/* QUICK LINKS */}
            <div>

              <h3 className="text-2xl font-bold">
                Quick Links
              </h3>

              <div className="mt-8 flex flex-col gap-5">

                <Link
                  to="/"
                  className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500"
                >
                  Home

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </Link>

                <Link
                  to="/about"
                  className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500"
                >
                  About

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </Link>

                <Link
                  to="/services"
                  className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500"
                >
                  Services

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </Link>

                <Link
                  to="/contact"
                  className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500"
                >
                  Contact

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </Link>

                <Link
                  to="/list-property"
                  className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500"
                >
                  List Property

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </Link>

              </div>

            </div>

            {/* SERVICES */}
            <div>

              <h3 className="text-2xl font-bold">
                Services
              </h3>

              <div className="mt-8 flex flex-col gap-5">

                <p className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500 cursor-pointer">
                  Buy Property

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </p>

                <p className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500 cursor-pointer">
                  Sell Property

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </p>

                <p className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500 cursor-pointer">
                  Interior Designing

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </p>

                <p className="group relative w-fit text-gray-400 hover:text-[#D4A017] transition duration-500 cursor-pointer">
                  Civil Construction

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#D4A017] group-hover:w-full transition-all duration-500"></span>

                </p>

              </div>

            </div>

            {/* CONTACT */}
            <div>

              <h3 className="text-2xl font-bold">
                Contact
              </h3>

              <div className="mt-8 flex flex-col gap-6">

                {/* Phone */}
                <div className="group flex items-start gap-4">

                  <Phone
                    className="text-[#D4A017] mt-1 transition duration-300 group-hover:scale-125"
                    size={20}
                  />

                  <a
                    href="tel:+917020000275"
                    className="text-gray-400 hover:text-[#D4A017] transition duration-300"
                  >
                    +91 70200-00275
                  </a>

                </div>

                {/* Email */}
                <div className="group flex items-start gap-4">

                  <Mail
                    className="text-[#D4A017] mt-1 transition duration-300 group-hover:scale-125"
                    size={20}
                  />

                  <a
                    href="mailto:luxurymart643@gmail.com"
                    className="text-gray-400 hover:text-[#D4A017] transition duration-300 break-all"
                  >
                    luxurymart643@gmail.com
                  </a>

                </div>

                {/* Location */}
                <div className="group flex items-start gap-4">

                  <MapPin
                    className="text-[#D4A017] mt-1 transition duration-300 group-hover:scale-125"
                    size={20}
                  />

                  <p className="text-gray-400 hover:text-[#D4A017] transition duration-300">
                    Digitally Serving Across Ludhiana
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Strip */}
        <div className="border-t border-white/10">

          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-5">

            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 Luxury Property Mart. All Rights Reserved.
            </p>

            <div className="flex items-center gap-6 text-sm text-gray-500">

              <Link
  to="/privacy-policy" className="hover:text-[#D4A017] transition duration-300 cursor-pointer">
                Privacy Policy
              </Link>

              <Link to="/terms-and-conditions" className="hover:text-[#D4A017] transition duration-300 cursor-pointer">
                Terms & Conditions
              </Link>

            </div>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;