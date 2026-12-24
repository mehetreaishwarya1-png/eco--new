import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaLeaf,
  FaArrowRight,
  FaPhone,
  FaHouse,
} from "react-icons/fa6";

const API_URL = "http://localhost:8082/api/auth";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLogin, setIsLogin] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const switchForm = (loginMode) => {
    setIsLogin(loginMode);
    setError("");
    setSuccess("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const saveUserSession = (data) => {
    const role = (data.role || "USER")
      .replace("ROLE_", "")
      .toUpperCase();

    const user = {
      name: data.name,
      email: data.email,
      role: role,
    };

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(user));

    if (role === "ADMIN") {
      navigate("/admin", { replace: true });
    } else {
      const from = location.state?.from;

      if (from) {
        navigate(from, { replace: true });
      } else {
        navigate("/user", { replace: true });
      }
    }
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      if (!data.token) {
        throw new Error("Login successful, but token was not received.");
      }

      saveUserSession(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.contactNumber)) {
      setError("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          contactNumber: "+91" + formData.contactNumber,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      if (data.token) {
        saveUserSession(data);
      } else {
        setSuccess("Account created successfully! Please login.");

        setFormData({
          name: "",
          email: "",
          contactNumber: "",
          password: "",
          confirmPassword: "",
        });

        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#f7f7f2] border border-gray-200 rounded-xl py-2.5 pl-11 pr-4 text-sm text-[#352a20] outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition";

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#f5f3ed] flex items-center justify-center p-2 sm:p-4">

      <div className="w-full max-w-6xl lg:h-[calc(100vh-32px)] lg:min-h-0 bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT IMAGE SECTION */}

        <div className="hidden lg:block relative h-full overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
            alt="Eco Friendly Home"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#1c281e]/90 via-[#1c281e]/20 to-transparent"></div>

          <div className="absolute top-8 left-8 flex items-center gap-3 text-white">
            <div className="w-11 h-11 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <FaLeaf className="text-2xl" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Eco-Friendly Home
              </h2>
              <p className="text-xs text-white/80">
                Live Green, Live Better
              </p>
            </div>
          </div>

          <div className="absolute bottom-12 left-10 right-10 text-white">

            <p className="text-green-300 font-semibold text-sm mb-3">
              WELCOME TO A GREENER FUTURE
            </p>

            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-4">
              Find Your Dream
              <br />
              Eco-Friendly Home
            </h1>

            <p className="text-white/80 text-sm leading-6 max-w-md">
              Discover beautiful, sustainable homes designed for
              comfortable living and a better tomorrow.
            </p>

            <div className="flex gap-3 mt-6">
              <span className="w-10 h-1 bg-green-400 rounded-full"></span>
              <span className="w-5 h-1 bg-white/50 rounded-full"></span>
              <span className="w-5 h-1 bg-white/50 rounded-full"></span>
            </div>

          </div>
        </div>

        {/* RIGHT FORM SECTION */}

        <div className="h-full overflow-y-auto flex items-center justify-center p-5 sm:p-8 lg:p-7 xl:p-10">

          <div className="w-full max-w-md">

            {/* BACK HOME */}

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 transition mb-5"
            >
              <FaHouse />
              Back to Home
            </Link>

            {/* MOBILE LOGO */}

            <div className="lg:hidden flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-green-100 text-green-700 rounded-xl flex items-center justify-center">
                <FaLeaf className="text-xl" />
              </div>

              <div>
                <h2 className="font-bold text-[#352a20]">
                  Eco-Friendly Home
                </h2>
                <p className="text-xs text-gray-500">
                  Live Green, Live Better
                </p>
              </div>
            </div>

            {/* HEADING */}

            <div className="mb-4">

              <p className="text-green-700 font-semibold text-xs tracking-wider mb-1">
                WELCOME TO ECO-FRIENDLY HOME
              </p>

              <h1 className="text-3xl font-bold text-[#352a20]">
                Create Account
              </h1>

              <p className="text-gray-500 text-sm mt-1">
                Login or register to explore your dream eco-friendly home.
              </p>

            </div>

            {/* LOGIN / REGISTER TABS */}

            <div className="grid grid-cols-2 bg-[#f3f3ed] p-1 rounded-xl mb-4">

              <button
                type="button"
                onClick={() => switchForm(true)}
                className={`py-2.5 rounded-lg text-sm font-semibold transition ${
                  isLogin
                    ? "bg-[#356b45] text-white shadow"
                    : "text-gray-600 hover:text-green-700"
                }`}
              >
                Login Here
              </button>

              <button
                type="button"
                onClick={() => switchForm(false)}
                className={`py-2.5 rounded-lg text-sm font-semibold transition ${
                  !isLogin
                    ? "bg-[#356b45] text-white shadow"
                    : "text-gray-600 hover:text-green-700"
                }`}
              >
                Register Here
              </button>

            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3 mb-3">
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg p-3 mb-3">
                {success}
              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={isLogin ? handleLogin : handleRegister}
              className="space-y-3"
            >

              {/* NAME */}

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-[#352a20] mb-1.5">
                    Full Name
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
              )}

              {/* EMAIL */}

              <div>
                <label className="block text-sm font-semibold text-[#352a20] mb-1.5">
                  Email Address
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* MOBILE NUMBER */}

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-[#352a20] mb-1.5">
                    Mobile Number
                  </label>

                  <div className="relative">
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <div className="absolute left-11 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      +91
                    </div>

                    <input
                      type="tel"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);

                        setFormData((prev) => ({
                          ...prev,
                          contactNumber: value,
                        }));

                        setError("");
                      }}
                      placeholder="Enter mobile number"
                      className="w-full bg-[#f7f7f2] border border-gray-200 rounded-xl py-2.5 pl-[75px] pr-4 text-sm text-[#352a20] outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
                      required
                    />
                  </div>
                </div>
              )}

              {/* PASSWORD */}

              <div>
                <label className="block text-sm font-semibold text-[#352a20] mb-1.5">
                  Password
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`${inputClass} pr-12`}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-700"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-[#352a20] mb-1.5">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      className={`${inputClass} pr-12`}
                      required
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-700"
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              )}

              {/* FORGOT PASSWORD */}

              {isLogin && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setError("Please contact the administrator to reset your password.")
                    }
                    className="text-xs font-semibold text-green-700 hover:text-green-900"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#356b45] hover:bg-[#285638] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition shadow-md mt-2"
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                  ? "Login to Account"
                  : "Create Account"}

                {!loading && <FaArrowRight />}
              </button>

            </form>

            {/* BOTTOM TEXT */}

            <div className="text-center mt-5">

              {isLogin ? (
                <p className="text-sm text-gray-500">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchForm(false)}
                    className="text-green-700 font-semibold hover:underline"
                  >
                    Register Here
                  </button>
                </p>
              ) : (
                <p className="text-sm text-gray-500">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchForm(true)}
                    className="text-green-700 font-semibold hover:underline"
                  >
                    Login Here
                  </button>
                </p>
              )}

            </div>

            {/* FOOTER */}

            <p className="text-center text-xs text-gray-400 mt-5">
              © 2026 Eco-Friendly Home. All Rights Reserved.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;