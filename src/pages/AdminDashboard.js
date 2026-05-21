import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, Navigate } from "react-router-dom";
import {
  Trash2,
  LogOut,
  X,
  Check,
} from "lucide-react";

function AdminDashboard() {

  const [session, setSession] = useState(undefined);

  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [activeTab, setActiveTab] = useState("properties");

  const [selectedImage, setSelectedImage] = useState(null);

  // FETCH PROPERTIES
  const fetchProperties = async () => {

    const { data } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setProperties(data);
    }
  };

  // FETCH INQUIRIES
  const fetchInquiries = async () => {

    const { data } = await supabase
      .from("inqueries")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setInquiries(data);
    }
  };

  // APPROVE PROPERTY
  const approveProperty = async (id) => {

    await supabase
      .from("properties")
      .update({
        approved: true,
      })
      .eq("id", id);

    fetchProperties();
  };

  // DELETE PROPERTY
  const deleteProperty = async (id) => {

    const confirmDelete = window.confirm(
      "Delete property?"
    );

    if (!confirmDelete) return;

    await supabase
      .from("properties")
      .delete()
      .eq("id", id);

    fetchProperties();
  };

  // LOGOUT
  const handleLogout = async () => {

    await supabase.auth.signOut();

    navigate("/admin");
  };

  // CHECK SESSION
  useEffect(() => {

    const getSession = async () => {

      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSession(session);
    };

    getSession();

  }, []);

  // FETCH DATA
  useEffect(() => {
    fetchProperties();
    fetchInquiries();
  }, []);

  // LOADING
  if (session === undefined) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  // PROTECT DASHBOARD
  if (!session) {
    return <Navigate to="/admin" />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* TOP BAR */}
      <div className="border-b border-white/5 sticky top-0 z-40 bg-black/80 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div>

            <p className="text-[11px] uppercase tracking-[4px] text-[#D4A017]">
              Admin Panel
            </p>

            <h1 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">
              Luxury Property Mart
            </h1>

          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 px-5 py-3 rounded-2xl transition"
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>

      </div>

      {/* TABS */}
      <div className="max-w-7xl mx-auto px-6 pt-10 flex gap-4">

        <button
          onClick={() => setActiveTab("properties")}
          className={`px-5 py-2.5 rounded-2xl text-sm transition ${
            activeTab === "properties"
              ? "bg-white text-black"
              : "bg-white/[0.03] border border-white/10 text-gray-300"
          }`}
        >
          Properties
        </button>

        <button
          onClick={() => setActiveTab("inquiries")}
          className={`px-5 py-2.5 rounded-2xl text-sm transition ${
            activeTab === "inquiries"
              ? "bg-white text-black"
              : "bg-white/[0.03] border border-white/10 text-gray-300"
          }`}
        >
          Inquiries
        </button>

      </div>

      {/* PROPERTIES */}
      {activeTab === "properties" && (

        <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-2 gap-6">

          {properties.map((property) => (

            <div
              key={property.id}
              className="bg-white/[0.03] border border-white/10 rounded-[32px] overflow-hidden"
            >

              {/* IMAGE */}
              <img
                src={property.image_url}
                alt={property.property_type}
                onClick={() => setSelectedImage(property.image_url)}
                className="w-full h-[260px] object-cover cursor-pointer hover:scale-105 transition duration-700"
              />

              {/* CONTENT */}
              <div className="p-7">

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h2 className="text-2xl font-semibold tracking-tight">
                      {property.property_type}
                    </h2>

                    <p className="mt-2 text-gray-500 text-sm">
                      {property.location}
                    </p>

                  </div>

                  <button
                    onClick={() => deleteProperty(property.id)}
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-3 rounded-2xl transition"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

                {/* PRICE */}
                <div className="mt-5 flex items-center justify-between">

                  <p className="text-xl font-semibold text-white">
                    {property.price}
                  </p>

                  <p className="text-xs text-gray-500">
                    {new Date(property.created_at).toLocaleDateString()}
                  </p>

                </div>

                {/* DETAILS */}
                <div className="mt-6 space-y-3">

                  <div className="flex flex-wrap gap-3">

                    <div className="bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300">
                      {property.owner_name}
                    </div>

                    <div className="bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300">
                      {property.phone}
                    </div>

                  </div>

                  <div className="bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300 w-fit">
                    {property.email}
                  </div>

                </div>

                {/* ACTIONS */}
                <div className="mt-6 flex gap-3">

                  {!property.approved && (

                    <button
                      onClick={() => approveProperty(property.id)}
                      className="flex items-center gap-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 px-5 py-2 rounded-xl text-sm transition"
                    >
                      <Check size={15} />
                      Approve
                    </button>

                  )}

                  {property.approved && (

                    <div className="bg-[#D4A017]/10 text-[#D4A017] px-5 py-2 rounded-xl text-sm">
                      Approved
                    </div>

                  )}

                </div>

              </div>

            </div>
          ))}

        </div>
      )}

      {/* INQUIRIES */}
      {activeTab === "inquiries" && (

        <div className="max-w-5xl mx-auto px-6 py-10 grid gap-5">

          {inquiries.map((inquiry) => (

            <div
              key={inquiry.id}
              className="bg-white/[0.03] border border-white/10 rounded-[28px] p-7"
            >

              <div className="flex flex-wrap gap-3">

                <div className="bg-white text-black px-4 py-2 rounded-full text-xs font-medium">
                  {inquiry.name}
                </div>

                <div className="bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300">
                  {inquiry.phone}
                </div>

                <div className="bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300">
                  {inquiry.email}
                </div>

              </div>

              <div className="mt-4 bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300 w-fit">
                {inquiry.property_requirement}
              </div>

              <p className="mt-6 text-gray-400 leading-relaxed text-sm">
                {inquiry.message}
              </p>

              <p className="mt-5 text-[11px] text-gray-600">
                {new Date(inquiry.created_at).toLocaleString()}
              </p>

            </div>
          ))}

        </div>
      )}

      {/* IMAGE MODAL */}
      {selectedImage && (

        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6">

          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
          >
            <X size={22} />
          </button>

          <div className="overflow-auto max-h-full max-w-full rounded-[30px]">

            <img
              src={selectedImage}
              alt="Full Property"
              className="max-w-full max-h-[90vh] object-contain rounded-[30px]"
            />

          </div>

        </div>
      )}

    </div>
  );
}

export default AdminDashboard;