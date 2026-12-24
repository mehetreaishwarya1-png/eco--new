
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaLeaf,
  FaHouse,
  FaEnvelope,
  FaHeart,
  FaUser,
  FaRightFromBracket,
  FaBars,
  FaXmark,
  FaCamera,
  FaTrash,
  FaPen,
  FaFloppyDisk,
  FaPhone,
  FaLocationDot,
  FaCircleCheck,
  FaClock,
  FaClipboardList,
  FaArrowRight,
} from "react-icons/fa6";

import SavedProperties from "./SavedProperties";

const API_URL = "http://localhost:8082";
const PROFILE_API = `${API_URL}/api/users/profile`;
const ENQUIRY_API = `${API_URL}/api/contacts/my-enquiries`;

function UserDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [enquiries, setEnquiries] = useState([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(true);
  const [enquiriesError, setEnquiriesError] = useState("");

  const [savedCount, setSavedCount] = useState(0);

  const [profileImage, setProfileImage] = useState("");
  const [editing, setEditing] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const token = localStorage.getItem("token");

  // --------------------------------
  // Load User Profile
  // --------------------------------

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchProfile();
    fetchEnquiries();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(PROFILE_API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Profile could not be loaded");
      }

      const data = await response.json();

      const profile = data.data || data;

      setUser((previous) => {
        const updatedUser = {
          ...previous,
          ...profile,
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        return updatedUser;
      });

      setFormData({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
      });

      setProfileImage(profile.profileImage || "");
    } catch (error) {
      console.error("Profile Error:", error);

      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  };

  // --------------------------------
  // Fetch Enquiries
  // --------------------------------

  const fetchEnquiries = async () => {
    try {
      setEnquiriesLoading(true);
      setEnquiriesError("");

      const response = await fetch(ENQUIRY_API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to load enquiries");
      }

      const data = await response.json();

      const result = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      setEnquiries(result);
    } catch (error) {
      console.error("Enquiry Error:", error);
      setEnquiriesError("Unable to load enquiries.");
    } finally {
      setEnquiriesLoading(false);
    }
  };

  // --------------------------------
  // Saved Properties Count
  // --------------------------------

  const updateSavedCount = () => {
    try {
      const email = user.email?.toLowerCase();

      if (!email) {
        setSavedCount(0);
        return;
      }

      const saved = JSON.parse(
        localStorage.getItem(`ecoSavedProperties_${email}`) || "[]"
      );

      setSavedCount(Array.isArray(saved) ? saved.length : 0);
    } catch {
      setSavedCount(0);
    }
  };

  useEffect(() => {
    updateSavedCount();

    window.addEventListener("focus", updateSavedCount);

    return () => {
      window.removeEventListener("focus", updateSavedCount);
    };
  }, [user.email]);

  // --------------------------------
  // Sidebar Menu
  // --------------------------------

  const handleMenuClick = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
    setEditing(false);
  };

  // --------------------------------
  // Logout
  // --------------------------------

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // --------------------------------
  // Profile Form
  // --------------------------------

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveProfile = () => {
    const updatedUser = {
      ...user,
      ...formData,
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setEditing(false);

    alert(
      "Profile updated locally. Database update requires a backend update API."
    );
  };

  const handleCancelEdit = () => {
    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
    });

    setEditing(false);
  };

  // --------------------------------
  // Upload Profile Image
  // --------------------------------

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setPhotoLoading(true);

      const response = await fetch(
        `${API_URL}/api/users/profile-image`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Image upload failed");
      }

      const data = await response.json();

      const imagePath =
        data.profileImage ||
        data.imageUrl ||
        data.data?.profileImage ||
        data.data?.imageUrl;

      if (imagePath) {
        setProfileImage(imagePath);

        const updatedUser = {
          ...user,
          profileImage: imagePath,
        };

        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      } else {
        await fetchProfile();
      }

      alert("Profile photo uploaded successfully!");
    } catch (error) {
      console.error("Image Upload Error:", error);
      alert("Unable to upload profile photo.");
    } finally {
      setPhotoLoading(false);
      e.target.value = "";
    }
  };

  // --------------------------------
  // Remove Profile Image
  // --------------------------------

  const handleRemoveImage = async () => {
    if (!window.confirm("Do you want to remove profile photo?")) {
      return;
    }

    try {
      setPhotoLoading(true);

      const response = await fetch(
        `${API_URL}/api/users/profile-image`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Image removal failed");
      }

      setProfileImage("");

      const updatedUser = {
        ...user,
        profileImage: null,
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      alert("Profile photo removed successfully!");
    } catch (error) {
      console.error("Remove Image Error:", error);
      alert("Unable to remove profile photo.");
    } finally {
      setPhotoLoading(false);
    }
  };

  // --------------------------------
  // Image URL
  // --------------------------------

  const getProfileImageUrl = () => {
    if (!profileImage) return "";

    if (profileImage.startsWith("http")) {
      return profileImage;
    }

    return `${API_URL}${profileImage.startsWith("/") ? "" : "/"}${profileImage}`;
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaHouse />,
    },
    {
      name: "My Enquiries",
      icon: <FaEnvelope />,
    },
    {
      name: "Saved Properties",
      icon: <FaHeart />,
    },
  ];

  return (
    <div className="min-h-screen h-screen bg-[#f7f5f1] flex overflow-hidden">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* -------------------------------- */}
      {/* Sidebar */}
      {/* -------------------------------- */}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 min-w-64 bg-[#352a20] text-white
          flex flex-col p-5
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >

        {/* Logo */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="bg-[#a9572d] p-3 rounded-xl">
              <FaLeaf className="text-xl" />
            </div>

            <div>
              <h2 className="text-xl font-bold">EcoHome</h2>
              <p className="text-xs text-gray-300">
                User Dashboard
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-xl"
          >
            <FaXmark />
          </button>
        </div>

        {/* Menu */}
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">
          Main Menu
        </p>

        <nav className="space-y-2 flex-1">

          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleMenuClick(item.name)}
              className={`
                w-full flex items-center gap-4
                px-4 py-3.5 rounded-xl
                text-left transition-all duration-200
                ${
                  activeTab === item.name
                    ? "bg-[#a9572d] text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>

              <span className="font-medium text-sm">
                {item.name}
              </span>
            </button>
          ))}

        </nav>

        {/* Bottom Menu */}
        <div className="border-t border-white/15 pt-5 space-y-2">

          {/* My Profile at Bottom */}
          <button
            onClick={() => handleMenuClick("My Profile")}
            className={`
              w-full flex items-center gap-4
              px-4 py-3.5 rounded-xl
              transition-all
              ${
                activeTab === "My Profile"
                  ? "bg-[#a9572d] text-white"
                  : "text-gray-300 hover:bg-white/10"
              }
            `}
          >
            <FaUser className="text-lg" />
            <span className="text-sm font-medium">My Profile</span>
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-300 hover:bg-red-500/15 transition-all"
          >
            <FaRightFromBracket className="text-lg" />
            <span className="text-sm font-medium">Logout</span>
          </button>

        </div>
      </aside>

      {/* -------------------------------- */}
      {/* Main Content */}
      {/* -------------------------------- */}

      <main className="flex-1 min-w-0 h-screen overflow-y-auto">

        {/* Top Header */}
        <header className="h-16 lg:h-20 bg-white border-b border-gray-100 px-5 lg:px-8 flex items-center justify-between sticky top-0 z-30">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-xl text-[#352a20]"
            >
              <FaBars />
            </button>

            <div>
              <h1 className="text-lg lg:text-xl font-bold text-[#352a20]">
                {activeTab}
              </h1>

              <p className="hidden sm:block text-xs text-gray-500">
                Welcome to your EcoHome account
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-[#352a20]">
                {user.name || "User"}
              </p>
              <p className="text-xs text-gray-500">Customer</p>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#a9572d] text-white flex items-center justify-center overflow-hidden font-bold">
              {getProfileImageUrl() ? (
                <img
                  src={getProfileImageUrl()}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                (user.name || "U").charAt(0).toUpperCase()
              )}
            </div>
          </div>

        </header>

        <div className="p-4 sm:p-6 lg:p-8 max-w-[1500px] mx-auto">

          {/* ================================= */}
          {/* DASHBOARD SECTION */}
          {/* ================================= */}

          {activeTab === "Dashboard" && (
            <div className="space-y-6">

              {/* Welcome Banner */}
              <section className="rounded-2xl bg-gradient-to-r from-[#352a20] to-[#795039] text-white p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-md">

                <div>
                  <p className="text-sm text-orange-200 mb-2">
                    Welcome Back!
                  </p>

                  <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                    Hello, {user.name?.split(" ")[0] || "User"}!
                  </h2>

                  <p className="text-sm text-gray-200 max-w-lg">
                    Manage your enquiries and explore your saved eco-friendly properties.
                  </p>

                  <button
                    onClick={() => navigate("/search")}
                    className="mt-5 bg-[#a9572d] hover:bg-[#c16a3d] px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition"
                  >
                    Explore Properties
                    <FaArrowRight />
                  </button>
                </div>

                <div className="hidden sm:flex w-28 h-28 rounded-full bg-white/10 items-center justify-center border border-white/20">
                  <FaLeaf className="text-6xl text-orange-200" />
                </div>

              </section>

              {/* Statistics Cards */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {/* Enquiries */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">
                        Total Enquiries
                      </p>

                      <h3 className="text-3xl font-bold text-[#352a20] mt-2">
                        {enquiries.length}
                      </h3>
                    </div>

                    <div className="w-14 h-14 rounded-xl bg-orange-100 text-[#a9572d] flex items-center justify-center text-2xl">
                      <FaEnvelope />
                    </div>
                  </div>

                  <button
                    onClick={() => handleMenuClick("My Enquiries")}
                    className="mt-5 text-sm text-[#a9572d] font-semibold flex items-center gap-2"
                  >
                    View Enquiries <FaArrowRight />
                  </button>
                </div>

                {/* Saved Properties */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">
                        Saved Properties
                      </p>

                      <h3 className="text-3xl font-bold text-[#352a20] mt-2">
                        {savedCount}
                      </h3>
                    </div>

                    <div className="w-14 h-14 rounded-xl bg-red-100 text-red-500 flex items-center justify-center text-2xl">
                      <FaHeart />
                    </div>
                  </div>

                  <button
                    onClick={() => handleMenuClick("Saved Properties")}
                    className="mt-5 text-sm text-[#a9572d] font-semibold flex items-center gap-2"
                  >
                    View Saved <FaArrowRight />
                  </button>
                </div>

                {/* Account Status */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition sm:col-span-2 xl:col-span-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">
                        Account Status
                      </p>

                      <h3 className="text-xl font-bold text-green-600 mt-2">
                        Active
                      </h3>
                    </div>

                    <div className="w-14 h-14 rounded-xl bg-green-100 text-green-600 flex items-center justify-center text-2xl">
                      <FaCircleCheck />
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-gray-500">
                    Your account is ready to use.
                  </p>
                </div>

              </section>

              {/* Recent Enquiries */}
              <section className="bg-white rounded-2xl p-5 lg:p-6 shadow-sm border border-gray-100">

                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#352a20]">
                      Recent Enquiries
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Your latest property enquiries
                    </p>
                  </div>

                  <button
                    onClick={() => handleMenuClick("My Enquiries")}
                    className="text-sm font-semibold text-[#a9572d]"
                  >
                    View All
                  </button>
                </div>

                {enquiriesLoading ? (
                  <p className="text-center py-6 text-gray-500 text-sm">
                    Loading enquiries...
                  </p>
                ) : enquiriesError ? (
                  <p className="text-center py-6 text-red-500 text-sm">
                    {enquiriesError}
                  </p>
                ) : enquiries.length === 0 ? (
                  <div className="text-center py-8">
                    <FaClipboardList className="text-3xl text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">
                      You have not submitted any enquiries yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {enquiries.slice(0, 3).map((item, index) => (
                      <div
                        key={item.id || index}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#faf9f7]"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-[#352a20] truncate">
                            {item.propertyName || item.subject || "Property Enquiry"}
                          </p>

                          <p className="text-xs text-gray-500 mt-1 truncate">
                            {item.message || "Enquiry submitted"}
                          </p>
                        </div>

                        <span className="text-xs text-[#a9572d] bg-orange-100 px-3 py-1 rounded-full shrink-0">
                          {item.status || "Submitted"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              </section>

            </div>
          )}

          {/* ================================= */}
          {/* MY ENQUIRIES */}
          {/* ================================= */}

          {activeTab === "My Enquiries" && (
            <section className="bg-white rounded-2xl p-5 lg:p-7 shadow-sm">

              <div className="mb-6">
                <h2 className="text-xl font-bold text-[#352a20]">
                  My Enquiries
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Check all your submitted property enquiries.
                </p>
              </div>

              {enquiriesLoading ? (
                <p className="text-center py-10 text-gray-500">
                  Loading enquiries...
                </p>
              ) : enquiriesError ? (
                <p className="text-center py-10 text-red-500">
                  {enquiriesError}
                </p>
              ) : enquiries.length === 0 ? (
                <div className="text-center py-16">
                  <FaEnvelope className="text-5xl text-gray-300 mx-auto mb-4" />

                  <h3 className="font-semibold text-[#352a20]">
                    No Enquiries Found
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Your property enquiries will appear here.
                  </p>

                  <button
                    onClick={() => navigate("/search")}
                    className="mt-5 bg-[#a9572d] text-white px-5 py-2.5 rounded-lg text-sm"
                  >
                    Explore Properties
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                  {enquiries.map((item, index) => (
                    <div
                      key={item.id || index}
                      className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-[#352a20]">
                            {item.propertyName || item.subject || "Property Enquiry"}
                          </h3>

                          <p className="text-xs text-gray-400 mt-1">
                            Enquiry #{item.id || index + 1}
                          </p>
                        </div>

                        <span className="text-xs bg-orange-100 text-[#a9572d] px-3 py-1 rounded-full">
                          {item.status || "Submitted"}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 mt-4">
                        {item.message || "No message available."}
                      </p>

                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                        <FaClock />
                        {item.createdAt || item.date || "Date not available"}
                      </div>
                    </div>
                  ))}

                </div>
              )}

            </section>
          )}

          {/* ================================= */}
          {/* SAVED PROPERTIES */}
          {/* ================================= */}

          {activeTab === "Saved Properties" && (
            <section className="bg-white rounded-2xl p-5 lg:p-7 shadow-sm">

              <div className="mb-6">
                <h2 className="text-xl font-bold text-[#352a20]">
                  Saved Properties
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  All your favourite properties in one place.
                </p>
              </div>

              <SavedProperties />

            </section>
          )}

          {/* ================================= */}
          {/* MY PROFILE */}
          {/* ================================= */}

          {activeTab === "My Profile" && (
            <section className="max-w-4xl mx-auto">

              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                <div className="bg-gradient-to-r from-[#352a20] to-[#795039] text-white p-6 lg:p-8">
                  <h2 className="text-2xl font-bold">
                    My Profile
                  </h2>

                  <p className="text-sm text-gray-200 mt-2">
                    Manage your personal account information.
                  </p>
                </div>

                <div className="p-6 lg:p-8">

                  {/* Profile Photo */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">

                    <div className="relative w-28 h-28 rounded-full bg-orange-100 flex items-center justify-center overflow-hidden border-4 border-orange-50">

                      {getProfileImageUrl() ? (
                        <img
                          src={getProfileImageUrl()}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-4xl font-bold text-[#a9572d]">
                          {(user.name || "U").charAt(0).toUpperCase()}
                        </span>
                      )}

                    </div>

                    <div className="text-center sm:text-left">
                      <h3 className="text-lg font-bold text-[#352a20]">
                        {user.name || "User"}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {user.email}
                      </p>

                      <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">

                        <label className="cursor-pointer bg-[#a9572d] hover:bg-[#8e4725] text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                          <FaCamera />
                          {photoLoading ? "Please wait..." : "Change Photo"}

                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={handleImageUpload}
                            disabled={photoLoading}
                          />
                        </label>

                        {profileImage && (
                          <button
                            onClick={handleRemoveImage}
                            disabled={photoLoading}
                            className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                          >
                            <FaTrash />
                            Remove
                          </button>
                        )}

                      </div>
                    </div>

                  </div>

                  <div className="border-t border-gray-100 pt-7">

                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-[#352a20]">
                          Personal Information
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          Your account details
                        </p>
                      </div>

                      {!editing && (
                        <button
                          onClick={() => setEditing(true)}
                          className="text-[#a9572d] flex items-center gap-2 text-sm font-semibold"
                        >
                          <FaPen />
                          Edit Profile
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                          Full Name
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={!editing}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#a9572d] disabled:bg-gray-50"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          disabled
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none bg-gray-50"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                          Phone Number
                        </label>

                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          disabled={!editing}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#a9572d] disabled:bg-gray-50"
                        />
                      </div>

                      {/* Role */}
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                          Account Role
                        </label>

                        <input
                          type="text"
                          value={user.role || "USER"}
                          disabled
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50"
                        />
                      </div>

                    </div>

                    {editing && (
                      <div className="flex justify-end gap-3 mt-7">

                        <button
                          onClick={handleCancelEdit}
                          className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-600 text-sm"
                        >
                          Cancel
                        </button>

                        <button
                          onClick={handleSaveProfile}
                          className="px-5 py-2.5 rounded-lg bg-[#a9572d] hover:bg-[#8e4725] text-white text-sm flex items-center gap-2"
                        >
                          <FaFloppyDisk />
                          Save Changes
                        </button>

                      </div>
                    )}

                  </div>

                </div>
              </div>

            </section>
          )}

        </div>
      </main>
    </div>
  );
}

export default UserDashboard;
