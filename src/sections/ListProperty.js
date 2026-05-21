import { motion } from "framer-motion";
import { useState } from "react";
import { Helmet } from "react-helmet";

import { supabase } from "../supabaseClient";

import {
  Building2,
  BadgeCheck,
  Globe,
  Users,
} from "lucide-react";

function ListProperty() {

  const [formData, setFormData] = useState({
    owner_name: "",
    email: "",
    phone: "",
    property_type: "",
    location: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);

  const features = [
    {
      icon: <Globe size={30} />,
      title: "Premium Digital Exposure",
      description:
        "Reach serious buyers across Ludhiana through our luxury digital platform.",
    },

    {
      icon: <Users size={30} />,
      title: "Verified Buyer Network",
      description:
        "Connect with genuine and high-intent property buyers quickly.",
    },

    {
      icon: <BadgeCheck size={30} />,
      title: "Professional Assistance",
      description:
        "From listings to negotiations, we help manage the entire process.",
    },

    {
      icon: <Building2 size={30} />,
      title: "Luxury Brand Presence",
      description:
        "Showcase your property through a premium modern real estate experience.",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  
  const handleSubmit = async (e) => {

  e.preventDefault();

  // VALIDATION
  if (
    !formData.owner_name ||
    !formData.email ||
    !formData.phone ||
    !formData.property_type ||
    !formData.location ||
    !formData.price ||
    !formData.description
  ) {

    alert("Please fill all required fields.");

    return;
  }

  // IMAGE VALIDATION
  if (!image) {
    alert("Please upload a property image.");
    return;
  }

  setLoading(true);

  let imageUrl = "";

  // UPLOAD IMAGE
  const fileName = `${Date.now()}-${image.name}`;

  const { error: uploadError } = await supabase
    .storage
    .from("property-images")
    .upload(fileName, image);

  if (uploadError) {

    console.log(uploadError);

    alert(uploadError.message);

    setLoading(false);

    return;
  }

  const {
    data: { publicUrl },
  } = supabase
    .storage
    .from("property-images")
    .getPublicUrl(fileName);

  imageUrl = publicUrl;

  // INSERT DATA
  const { error } = await supabase
    .from("properties")
    .insert([
      {
        ...formData,
        image_url: imageUrl,
      },
    ]);

  setLoading(false);

  if (error) {

    console.log(error);

    alert(error.message);

  } else {

    alert("Property submitted successfully!");

    setFormData({
      owner_name: "",
      email: "",
      phone: "",
      property_type: "",
      location: "",
      price: "",
      description: "",
    });

    setImage(null);
  }
};

  return (
    <>

      {/* SEO */}
      <Helmet>

        <title>
          List Your Property | Luxury Property Mart Ludhiana
        </title>

        <meta
          name="description"
          content="List your luxury property in Ludhiana with Luxury Property Mart. Reach serious buyers, get premium exposure, and showcase your property professionally."
        />

        <meta
          name="keywords"
          content="list property Ludhiana, sell property Ludhiana, luxury property listing Ludhiana, property dealer Ludhiana, real estate listing Ludhiana"
        />

        <meta
          property="og:title"
          content="List Your Property | Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Submit your property and connect with serious luxury property buyers across Ludhiana."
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
          content="https://luxurypropertymart.in/listproperty"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/listproperty"
        />

      </Helmet>

      <div className="bg-black text-white overflow-hidden">

        {/* HERO */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">

          {/* Background */}
          <div className="absolute inset-0">

            <motion.img
              src="/property1.jpg"
              alt="List Luxury Property In Ludhiana"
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
          <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24">

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[#D4A017] uppercase tracking-[5px] text-sm"
            >
              List Your Property
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="mt-8 text-6xl md:text-8xl lg:text-[110px] font-bold leading-[0.9] tracking-[-4px]"
            >
              Showcase
              <br />
              Your Luxury
              <br />
              Property.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4 }}
              className="mt-10 text-gray-300 text-lg md:text-2xl max-w-3xl leading-relaxed"
            >
              Reach serious buyers across Ludhiana through our premium digital real estate platform.
            </motion.p>

          </div>

        </section>

        {/* FORM SECTION */}
        <section
          id="listing-form"
          className="bg-black py-24 md:py-36"
        >

          <div className="max-w-5xl mx-auto px-6">

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >

              <p className="text-[#D4A017] uppercase tracking-[5px] text-sm">
                Submit Property
              </p>

              <h2 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
                List Your Property
                <br />
                With Ease.
              </h2>

            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
              className="mt-20 bg-white/[0.03] border border-white/10 rounded-[40px] p-8 md:p-14 space-y-6"
            >

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  name="owner_name"
                  value={formData.owner_name}
                  onChange={handleChange}
                  placeholder="Owner Name"
                  aria-label="Owner Name"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
                />

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
                />

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  name="property_type"
                  value={formData.property_type}
                  onChange={handleChange}
                  placeholder="Property Type"
                  aria-label="Property Type"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
                />

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Property Location"
                  aria-label="Property Location"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
                />

              </div>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                aria-label="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
              />

              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Expected Price"
                aria-label="Expected Price"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
              />

              <textarea
                rows="6"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Property Description"
                aria-label="Property Description"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition resize-none"
              ></textarea>

              {/* Upload Images */}
              <div>

                <label className="block mb-4 text-lg font-medium text-white">
                  Upload Property Images
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  aria-label="Upload Property Images"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-gray-400 outline-none focus:border-[#D4A017] transition"
                />

              </div>

              <button
                type="submit"
                aria-label="Submit Property"
                className="w-full bg-[#D4A017] hover:bg-[#b98b12] text-black py-5 rounded-2xl text-lg font-semibold transition duration-300"
              >
                {loading ? "Submitting..." : "Submit Property"}
              </button>

            </motion.form>

          </div>

        </section>

      </div>

    </>
  );
}

export default ListProperty;