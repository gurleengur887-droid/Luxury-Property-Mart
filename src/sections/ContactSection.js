import { motion } from "framer-motion";
import { useState } from "react";
import { Helmet } from "react-helmet";

import { supabase } from "../supabaseClient";

import {
  PhoneCall,
  Mail,
  MessageCircle,
  Globe,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
    FaYoutube,
} from "react-icons/fa";

function ContactSection() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    property_requirement: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATION
    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.property_requirement ||
      !formData.message
    ) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("inqueries")
      .insert([formData]);

    setLoading(false);

    if (error) {

      console.log(error);

      alert(error.message);

    } else {

      alert("Inquiry submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        property_requirement: "",
        message: "",
      });

    }

  };

  const contactCards = [
    {
      icon: <PhoneCall size={28} />,
      title: "Call Us",
      info: "+91 70200 00275",
      link: "tel:+917020000275",
    },

    {
      icon: <Mail size={28} />,
      title: "Email Us",
      info: "luxurymart643@gmail.com",
      link: "mailto:luxurymart643@gmail.com",
    },

    {
      icon: <MessageCircle size={28} />,
      title: "WhatsApp",
      info: "+91 70200 00275",
      link:
        "https://wa.me/917020000275?text=Hi%20I%20am%20interested%20in%20your%20properties",
    },

    {
      icon: <Globe size={28} />,
      title: "Digital Platform",
      info: "Serving Across Ludhiana",
      link: "https://luxurypropertymart.in",
    },
  ];

  return (
    <>

      {/* SEO */}
      <Helmet>

        <title>
          Contact Luxury Property Mart | Property Dealer in Ludhiana
        </title>

        <meta
          name="description"
          content="Contact Luxury Property Mart for buying, selling, or listing luxury properties in Ludhiana. Get expert real estate consultation and premium property assistance."
        />

        <meta
          name="keywords"
          content="contact property dealer Ludhiana, luxury property consultant Ludhiana, real estate contact Ludhiana, buy property Ludhiana, sell property Ludhiana"
        />

        <meta
          property="og:title"
          content="Contact Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Reach out to Luxury Property Mart for premium real estate services in Ludhiana."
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
          content="https://luxurypropertymart.in/contact"
        />

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="Contact Luxury Property Mart"
        />

        <meta
          name="twitter:description"
          content="Reach out to Luxury Property Mart for premium real estate services in Ludhiana."
        />

        <meta
          name="twitter:image"
          content="https://luxurypropertymart.in/og-image.png"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/contact"
        />

      </Helmet>

      <div className="bg-black text-white overflow-hidden">

        {/* HERO */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">

          {/* Background */}
          <div className="absolute inset-0">

            <motion.img
              src="/property3.jpg"
              alt="Luxury Property Contact in Ludhiana"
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

            <div className="absolute inset-0 bg-black/70"></div>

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
              Contact Us
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="mt-8 text-6xl md:text-8xl lg:text-[120px] font-bold leading-[0.9] tracking-[-4px]"
            >
              Let’s
              <br />
              Connect.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4 }}
              className="mt-10 text-gray-300 text-lg md:text-2xl max-w-3xl leading-relaxed"
            >
              Luxury real estate solutions, digitally delivered across Ludhiana.
            </motion.p>

          </div>

        </section>

        {/* CONTACT SECTION */}
        <section className="bg-[#f8f8f6] text-black py-24 md:py-36">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid lg:grid-cols-2 gap-16 items-start">

              {/* LEFT */}
              <div>

                <p className="text-[#D4A017] uppercase tracking-[5px] text-sm font-semibold">
                  Get In Touch
                </p>

                <h2 className="mt-6 text-4xl md:text-6xl font-bold leading-[1.05] tracking-[-2px] max-w-xl">
                  Start Your
                  <br />
                  Property Journey.
                </h2>

              <div className="mt-8 flex flex-wrap items-center gap-4">
{/* SOCIAL ICONS */}
<div className="mt-8 flex items-center gap-5">

  {/* Instagram */}
  <a
    href="https://www.instagram.com/luxurypropertymart?igsh=am5zcnhhOTdvdDdx"
    target="_blank"
    rel="noopener noreferrer"
    className="group w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-[#D4A017] hover:-translate-y-1 hover:shadow-2xl transition duration-300"
  >

    <FaInstagram
      size={22}
      className="group-hover:scale-110 transition duration-300"
    />

  </a>

  {/* Facebook */}
  <a
    href="https://www.facebook.com/share/1BBcEx2egi/"
    target="_blank"
    rel="noopener noreferrer"
    className="group w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-[#D4A017] hover:-translate-y-1 hover:shadow-2xl transition duration-300"
  >

    <FaFacebookF
      size={20}
      className="group-hover:scale-110 transition duration-300"
    />

  </a>

  {/* YouTube */}
  <a
    href="https://youtube.com/@luxurymart-d2r?si=w4pCk1YfOchjO9rO"
    target="_blank"
    rel="noopener noreferrer"
    className="group w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-[#D4A017] hover:-translate-y-1 hover:shadow-2xl transition duration-300"
  >

    <FaYoutube
      size={22}
      className="group-hover:scale-110 transition duration-300"
    />

  </a>

</div>
  </div>

                {/* CONTACT CARDS */}
                <div className="mt-10 grid sm:grid-cols-2 gap-6">

                  {contactCards.map((card, index) => (
                    <a
                      key={index}
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >

                      <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.8,
                          delay: index * 0.1,
                        }}
                        viewport={{ once: true }}
                        className="group bg-white rounded-[30px] p-7 shadow-lg hover:-translate-y-3 hover:shadow-2xl transition-all duration-700 border border-transparent hover:border-[#D4A017]/30"
                      >

                        <div className="text-[#D4A017]">
                          {card.icon}
                        </div>

                        <h3 className="mt-6 text-2xl font-bold">
                          {card.title}
                        </h3>

                        <div className="mt-4 w-14 h-[2px] bg-[#D4A017] group-hover:w-24 transition-all duration-700"></div>

                        <p className="mt-5 text-gray-600 leading-relaxed">
                          {card.info}
                        </p>

                      </motion.div>

                    </a>
                  ))}

                </div>

              </div>

              {/* RIGHT */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl h-fit"
              >

                <h3 className="text-4xl font-bold">
                  Send An Inquiry
                </h3>

                <form
                  onSubmit={handleSubmit}
                  className="mt-10 space-y-6"
                >

                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full border border-black/10 rounded-2xl px-6 py-5 outline-none focus:border-[#D4A017] transition"
                  />

                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="w-full border border-black/10 rounded-2xl px-6 py-5 outline-none focus:border-[#D4A017] transition"
                  />

                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="w-full border border-black/10 rounded-2xl px-6 py-5 outline-none focus:border-[#D4A017] transition"
                  />

                  <input
                    type="text"
                    required
                    name="property_requirement"
                    value={formData.property_requirement}
                    onChange={handleChange}
                    placeholder="Property Requirement"
                    aria-label="Property Requirement"
                    className="w-full border border-black/10 rounded-2xl px-6 py-5 outline-none focus:border-[#D4A017] transition"
                  />

                  <textarea
                    rows="5"
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirement..."
                    aria-label="Message"
                    className="w-full border border-black/10 rounded-2xl px-6 py-5 outline-none focus:border-[#D4A017] transition resize-none"
                  ></textarea>

                  <button
                    type="submit"
                    aria-label="Send Inquiry"
                    className="w-full bg-[#D4A017] hover:bg-[#b98b12] text-black py-5 rounded-2xl text-lg font-semibold transition duration-300"
                  >
                    {loading ? "Submitting..." : "Send Inquiry"}
                  </button>

                </form>

              </motion.div>

            </div>

          </div>

        </section>

      </div>

    </>
  );
}

export default ContactSection;