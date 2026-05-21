import {
  ShieldCheck,
  Lock,
  Database,
  Cookie,
  Mail,
} from "lucide-react";

import { Helmet } from "react-helmet";

function PrivacyPolicy() {

  return (
    <>

      {/* SEO */}
      <Helmet>

        <title>
          Privacy Policy | Luxury Property Mart
        </title>

        <meta
          name="description"
          content="Read the Privacy Policy of Luxury Property Mart to understand how we collect, protect, and use your personal information while providing luxury real estate services in Ludhiana."
        />

        <meta
          name="keywords"
          content="privacy policy luxury property mart, property website privacy policy, luxury real estate Ludhiana, data protection real estate website"
        />

        <meta
          property="og:title"
          content="Privacy Policy | Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Learn how Luxury Property Mart protects your personal information and ensures secure real estate experiences."
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:url"
          content="https://luxurypropertymart.in/privacy-policy"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/privacy-policy"
        />

      </Helmet>

      <section className="relative min-h-screen bg-black text-white overflow-hidden py-28 md:py-36">

        {/* BACKGROUND GLOW */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D4A017]/10 blur-[180px] rounded-full"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">

          {/* HERO */}
          <div className="text-center">

            <div className="inline-flex items-center gap-3 bg-white/[0.03] border border-white/10 px-5 py-3 rounded-full backdrop-blur-xl">

              <ShieldCheck
                size={18}
                className="text-[#D4A017]"
              />

              <p className="text-[#D4A017] uppercase tracking-[4px] text-xs font-medium">
                Privacy & Protection
              </p>

            </div>

            <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              Privacy
              <br />
              Policy
            </h1>

            <p className="mt-10 max-w-3xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed">
              At Luxury Property Mart, your trust matters. We are committed to
              protecting your personal information with transparency, security,
              and professional responsibility.
            </p>

          </div>

          {/* MAIN GRID */}
          <div className="mt-24 grid gap-8 md:grid-cols-2">

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">
                <Database size={26} />
              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Information We Collect
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                We may collect details such as your name, email address, phone
                number, property preferences, and listing information submitted
                through our website forms.
              </p>

            </div>

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">
                <Lock size={26} />
              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Data Security
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                We implement industry-standard security measures to protect your
                information against unauthorized access, misuse, or disclosure.
              </p>

            </div>

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">
                <Cookie size={26} />
              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Cookies & Analytics
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                Cookies and analytics tools may be used to improve website
                performance, user experience, and understand visitor activity.
              </p>

            </div>

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">
                <ShieldCheck size={26} />
              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Your Rights
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                You may request access, correction, or removal of your personal
                information by contacting us through our official channels.
              </p>

            </div>

          </div>

          {/* LARGE SECTION */}
          <div className="mt-24 bg-gradient-to-b from-white/[0.04] to-white/[0.02] border border-white/10 rounded-[42px] p-10 md:p-16 backdrop-blur-2xl">

            <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              How We Use
              <br />
              Your Information
            </h2>

            <div className="mt-12 grid md:grid-cols-2 gap-10 text-gray-400 text-lg leading-relaxed">

              <div>
                Your information helps us respond to property inquiries,
                communicate with buyers and sellers, manage property listings,
                and improve our customer experience.
              </div>

              <div>
                We do not sell personal data to third parties. Trusted tools and
                services may be used strictly for website functionality,
                analytics, and secure platform operations.
              </div>

            </div>

          </div>

          {/* CONTACT */}
          <div className="mt-24 text-center">

            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#D4A017]/10 text-[#D4A017] border border-[#D4A017]/20">

              <Mail size={34} />

            </div>

            <h2 className="mt-8 text-4xl md:text-5xl font-bold tracking-tight">
              Questions About Privacy?
            </h2>

            <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
              If you have any concerns regarding your personal data or this
              Privacy Policy, feel free to contact Luxury Property Mart through
              our official communication channels.
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default PrivacyPolicy;