import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { Helmet } from "react-helmet";

import Navbar from "./components/Navbar";

import HeroSection from "./sections/HeroSection";
import ServicesSection from "./sections/ServicesSection";
import FeaturedPropertiesSection from "./sections/FeaturedPropertiesSection";
import WhyChooseUs from "./sections/WhyChooseUs";
import AreaSection from "./sections/AreaSection";

import PrivacyPolicy from "./sections/PrivacyPolicy";
import AboutVisionSection from "./sections/AboutVisionSection";
import ContactSection from "./sections/ContactSection";
import ListProperty from "./sections/ListProperty";
import Services from "./sections/Services";

import Footer from "./sections/Footer";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import TermsConditions from "./sections/TermsConditions";
import AreaProperties from "./pages/AreaProperties";
function Home() {

  return (
    <>

      {/* HOME PAGE SEO */}
      <Helmet>

        <title>
          Luxury Property Mart | Luxury Real Estate In Ludhiana
        </title>

        <meta
          name="description"
          content="Luxury Property Mart offers premium luxury properties, villas, flats, interior designing and construction services in Ludhiana."
        />

        <meta
          name="keywords"
          content="luxury properties Ludhiana, property dealer Ludhiana, villas in Ludhiana, buy property Ludhiana, luxury homes Ludhiana"
        />

        <meta
          property="og:title"
          content="Luxury Property Mart"
        />

        <meta
          property="og:description"
          content="Explore premium luxury real estate services in Ludhiana."
        />

        <meta
          property="og:image"
          content="https://luxurypropertymart.in/property1.jpg"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:url"
          content="https://luxurypropertymart.in"
        />

        <link
          rel="canonical"
          href="https://luxurypropertymart.in"
        />

      </Helmet>

      <HeroSection />

      <ServicesSection />

      <FeaturedPropertiesSection />

      <WhyChooseUs />

      <AreaSection />

    </>
  );
}

function AppContent() {

  const location = useLocation();

  const hideLayout =
    location.pathname === "/admin" ||
    location.pathname === "/admin-dashboard";

  return (
    <>

      {/* Navbar */}
      {!hideLayout && <Navbar />}

      {/* Routes */}
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<AboutVisionSection />}
        />

        <Route
          path="/contact"
          element={<ContactSection />}
        />

        <Route
          path="/listproperty"
          element={<ListProperty />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/admin"
          element={<AdminLogin />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms-and-conditions"
          element={<TermsConditions />}
        />
      
    
       <Route
  path="/area/:areaName"
  element={<AreaProperties />}
/>

      </Routes>

      {/* Footer */}
      {!hideLayout && <Footer />}

    </>
  );
}

function App() {

  return (
    <BrowserRouter>

      <AppContent />

    </BrowserRouter>
  );
}

export default App;