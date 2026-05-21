import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  Scale,
  BadgeCheck,
  Mail,
} from "lucide-react";

import { Helmet } from "react-helmet";

function TermsConditions() {

  return (
    <>

      {/* SEO */}
      <Helmet>

        <title>
          Terms & Conditions | Luxury Property Mart
        </title>

        <meta
          name="description"
          content="Read the Terms & Conditions of Luxury Property Mart regarding property listings, platform usage, legal responsibilities, and user guidelines for luxury real estate services in Ludhiana."
        />

        <meta
          name="keywords"
          content="terms and conditions luxury property mart, property listing rules, luxury real estate Ludhiana, real estate legal terms, property website guidelines"
        />

        <meta
          property="og:title"
          content="Terms & Conditions | Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Understand the legal guidelines, property listing rules, and platform responsibilities of Luxury Property Mart."
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:url"
          content="https://luxurypropertymart.in/terms-and-conditions"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in/terms-and-conditions"
        />

      </Helmet>

      <section className="relative min-h-screen bg-black text-white overflow-hidden py-28 md:py-36">

        {/* BACKGROUND GLOW */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D4A017]/10 blur-[180px] rounded-full"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">

          {/* HERO */}
          <div className="text-center">

            <div className="inline-flex items-center gap-3 bg-white/[0.03] border border-white/10 px-5 py-3 rounded-full backdrop-blur-xl">

              <FileText
                size={18}
                className="text-[#D4A017]"
              />

              <p className="text-[#D4A017] uppercase tracking-[4px] text-xs font-medium">
                Legal Agreement
              </p>

            </div>

            <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              Terms &
              <br />
              Conditions
            </h1>

            <p className="mt-10 max-w-3xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed">
              These Terms & Conditions govern your use of Luxury Property Mart
              and outline the responsibilities, limitations, and legal agreements
              between users and our platform.
            </p>

          </div>

          {/* GRID */}
          <div className="mt-24 grid gap-8 md:grid-cols-2">

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">

                <BadgeCheck size={26} />

              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Acceptance of Terms
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                By accessing or using our website, you agree to comply with these
                Terms & Conditions and all applicable laws and regulations.
              </p>

            </div>

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">

                <ShieldCheck size={26} />

              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Property Listings
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                Property information submitted by users must be accurate and
                lawful. Luxury Property Mart reserves the right to approve,
                reject, or remove listings at its discretion.
              </p>

            </div>

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">

                <Scale size={26} />

              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Limitation of Liability
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                Luxury Property Mart is not responsible for inaccuracies,
                disputes, financial losses, or agreements made between buyers,
                sellers, or third parties.
              </p>

            </div>

            {/* CARD */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-[36px] p-8 md:p-10 hover:border-[#D4A017]/40 transition duration-500 backdrop-blur-xl">

              <div className="w-14 h-14 rounded-2xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">

                <AlertTriangle size={26} />

              </div>

              <h2 className="mt-8 text-3xl font-semibold tracking-tight">
                Prohibited Activities
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                Users must not submit misleading information, fraudulent
                properties, spam, harmful content, or attempt unauthorized access
                to the platform.
              </p>

            </div>

          </div>

          {/* LARGE SECTION */}
          <div className="mt-24 bg-gradient-to-b from-white/[0.04] to-white/[0.02] border border-white/10 rounded-[42px] p-10 md:p-16 backdrop-blur-2xl">

            <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              Platform Usage
              <br />
              Guidelines
            </h2>

            <div className="mt-12 grid md:grid-cols-2 gap-10 text-gray-400 text-lg leading-relaxed">

              <div>
                Users are responsible for ensuring that all submitted
                information, documents, and property details are authentic and
                legally valid.
              </div>

              <div>
                Luxury Property Mart may update, suspend, or modify platform
                features, policies, or listings without prior notice when
                necessary.
              </div>

            </div>

          </div>

          {/* CONTACT */}
          <div className="mt-24 text-center">

            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#D4A017]/10 text-[#D4A017] border border-[#D4A017]/20">

              <Mail size={34} />

            </div>

            <h2 className="mt-8 text-4xl md:text-5xl font-bold tracking-tight">
              Need Clarification?
            </h2>

            <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
              If you have questions regarding these Terms & Conditions, please
              contact Luxury Property Mart through our official communication
              channels.
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default TermsConditions;