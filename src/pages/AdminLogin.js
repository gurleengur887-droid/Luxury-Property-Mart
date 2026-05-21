import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      navigate("/admin-dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex items-center justify-center relative">

      {/* Background */}
      <div className="absolute inset-0">

        <motion.img
          src="/property2.jpg"
          alt="Luxury Admin"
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

        <div className="absolute inset-0 bg-black/75"></div>

        <div className="absolute inset-0 bg-gradient-to-tr from-[#D4A017]/10 via-transparent to-transparent"></div>

      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-xl mx-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 md:p-12"
      >

        <p className="text-[#D4A017] uppercase tracking-[5px] text-sm">
          Admin Panel
        </p>

        <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
          Welcome
          <br />
          Back.
        </h1>

        <p className="mt-6 text-gray-400 text-lg leading-relaxed">
          Secure access to Luxury Property Mart management dashboard.
        </p>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="mt-12 space-y-6"
        >

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[#D4A017] transition"
          />

          <button
            type="submit"
            className="w-full bg-[#D4A017] hover:bg-[#b98b12] text-black py-5 rounded-2xl text-lg font-semibold transition duration-300"
          >
            {loading ? "Signing In..." : "Access Dashboard"}
          </button>

        </form>

      </motion.div>

    </div>
  );
}

export default AdminLogin;