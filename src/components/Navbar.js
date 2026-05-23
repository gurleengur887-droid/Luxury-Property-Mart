import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenu]);

  const closeMenu = () => {
    setMobileMenu(false);
  };

  // SCROLL TO AREAS SECTION
  const scrollToAreas = () => {
  closeMenu();

  // IF USER IS ON ANOTHER PAGE
  if (window.location.pathname !== "/") {
    window.location.href = "/?scroll=areas";
    return;
  }

  // IF USER IS ALREADY ON HOME PAGE
  const section = document.getElementById("areas");

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
    });
  }
};

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/40 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          aria-label="Luxury Property Mart Home"
          onClick={closeMenu}
        >
          <img
            src="/logo7.png"
            alt="Luxury Property Mart Logo"
            className="w-24 md:w-32 object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-10 text-white font-medium"
        >
          <Link
            to="/"
            className="hover:text-[#D4A017] transition"
          >
            Home
          </Link>

          <button
            onClick={scrollToAreas}
            className="hover:text-[#D4A017] transition"
          >
            Properties
          </button>

          <Link
            to="/services"
            className="hover:text-[#D4A017] transition"
          >
            Services
          </Link>

          <Link
            to="/about"
            className="hover:text-[#D4A017] transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="hover:text-[#D4A017] transition"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Button */}
        <Link
          to="/listproperty"
          aria-label="List Your Property"
          className="hidden md:block border border-white text-white px-7 py-3 rounded-full hover:bg-white hover:text-black transition duration-300"
        >
          List Property
        </Link>

        {/* Mobile Menu Button */}
        <button
          aria-label="Open Mobile Menu"
          onClick={() => setMobileMenu(true)}
          className="md:hidden text-white"
        >
          <Menu size={30} />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-2xl z-[100] transition-all duration-500 md:hidden ${
          mobileMenu
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >
        {/* Top */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          {/* Logo */}
          <img
            src="/logo7.png"
            alt="Luxury Property Mart Logo"
            className="w-24 object-contain"
          />

          {/* Close */}
          <button
            aria-label="Close Mobile Menu"
            onClick={() => setMobileMenu(false)}
            className="text-white"
          >
            <X size={32} />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center justify-center h-[80vh] gap-8 text-white">
          <Link
            to="/"
            onClick={closeMenu}
            className="text-3xl font-semibold hover:text-[#D4A017] transition"
          >
            Home
          </Link>

          <button
            onClick={scrollToAreas}
            className="text-3xl font-semibold hover:text-[#D4A017] transition"
          >
            Properties
          </button>

          <Link
            to="/services"
            onClick={closeMenu}
            className="text-3xl font-semibold hover:text-[#D4A017] transition"
          >
            Services
          </Link>

          <Link
            to="/about"
            onClick={closeMenu}
            className="text-3xl font-semibold hover:text-[#D4A017] transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="text-3xl font-semibold hover:text-[#D4A017] transition"
          >
            Contact
          </Link>

          {/* Mobile CTA */}
          <Link
            to="/listproperty"
            onClick={closeMenu}
            className="mt-6 border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition duration-300"
          >
            List Property
          </Link>
        </div>
      </div>
    </header>
  );
}
export default Navbar;