
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaHouse,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaLeaf,
  FaArrowRight,
  FaArrowLeft,
  FaCheck,
  FaSeedling,
  FaPhone,
} from "react-icons/fa6";

const API_URL = "http://localhost:8082/api/auth/register";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "contactNumber") {
      const cleanedValue = value.replace(/\D/g, "").slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        contactNumber: cleanedValue,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.name.trim().length < 2) {
      setError("Please enter a valid full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.contactNumber)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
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
        throw new Error(
          data.message || data.error || "Registration failed."
        );
      }

      if (!data.token) {
        throw new Error("Registration response did not contain a token.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent py-3.5 pl-3 pr-3 text-sm text-[#352a20] outline-none placeholder:text-gray-400";

  return (
    <div className="min-h-screen bg-[#f5f3ed] p-3 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[30px] bg-white shadow-[0_25px_80px_rgba(53,42,32,0.13)] lg:grid-cols-2">

        {/* LEFT IMAGE SECTION */}
        <div className="relative hidden min-h-[760px] overflow-hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1400"
            alt="Beautiful green eco friendly home"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#1c291e]/30 via-[#1c291e]/20 to-[#17251b]/95" />

          <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#a9572d] shadow-lg">
                <FaHouse className="text-2xl" />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-wide">
                  Eco Home
                </h1>
                <p className="text-xs tracking-widest text-white/75">
                  LIVE GREEN. LIVE BETTER.
                </p>
              </div>
            </Link>

            <div className="max-w-lg">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 backdrop-blur-md">
                <FaLeaf className="text-[#c9e8a6]" />
                <span className="text-xs font-semibold tracking-wider">
                  A BETTER WAY TO LIVE
                </span>
              </div>

              <h2 className="text-5xl font-bold leading-tight">
                Your Dream Home,
                <span className="block text-[#c9e8a6]">
                  A Greener Future.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-8 text-white/80">
                Discover beautiful sustainable homes and take
                your first step towards a smarter, greener lifestyle.
              </p>

              <div className="mt-9 flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c9e8a6] text-[#263c25]">
                  <FaSeedling className="text-xl" />
                </div>

                <div>
                  <p className="font-semibold">Live Sustainably</p>
                  <p className="text-sm text-white/70">
                    Make every choice count.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs tracking-wide text-white/60">
              © 2026 Eco Home. Building a greener tomorrow.
            </p>
          </div>
        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">

            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#a9572d] transition hover:-translate-x-1"
            >
              <FaArrowLeft />
              Back to Home
            </Link>

            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e8] text-[#567b48] lg:hidden">
                <FaHouse className="text-2xl" />
              </div>

              <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[3px] text-[#a9572d]">
                <FaLeaf />
                Join Our Community
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight text-[#352a20]">
                Create Account
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Start your journey towards a beautiful and sustainable home.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">

              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#352a20]">
                  Full Name
                </label>

                <div className="flex items-center rounded-2xl border border-[#e9e5de] bg-[#faf9f6] px-4 transition focus-within:border-[#a9572d] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#a9572d]/10">
                  <FaUser className="text-[#a9572d]" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#352a20]">
                  Email Address
                </label>

                <div className="flex items-center rounded-2xl border border-[#e9e5de] bg-[#faf9f6] px-4 transition focus-within:border-[#a9572d] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#a9572d]/10">
                  <FaEnvelope className="text-[#a9572d]" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* CONTACT NUMBER */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#352a20]">
                  Contact Number
                </label>

                <div className="flex items-center rounded-2xl border border-[#e9e5de] bg-[#faf9f6] px-4 transition focus-within:border-[#a9572d] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#a9572d]/10">
                  <FaPhone className="text-[#a9572d]" />

                  <span className="ml-3 border-r border-gray-300 pr-3 text-sm font-semibold text-[#352a20]">
                    +91
                  </span>

                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    autoComplete="tel-national"
                    inputMode="numeric"
                    maxLength={10}
                    className={inputClass}
                    required
                  />
                </div>

                <p className="mt-1 text-xs text-gray-400">
                  We will use this number for OTP and account notifications.
                </p>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#352a20]">
                  Password
                </label>

                <div className="flex items-center rounded-2xl border border-[#e9e5de] bg-[#faf9f6] px-4 transition focus-within:border-[#a9572d] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#a9572d]/10">
                  <FaLock className="text-[#a9572d]" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    autoComplete="new-password"
                    className={inputClass}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-[#a9572d]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#352a20]">
                  Confirm Password
                </label>

                <div className="flex items-center rounded-2xl border border-[#e9e5de] bg-[#faf9f6] px-4 transition focus-within:border-[#a9572d] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#a9572d]/10">
                  <FaLock className="text-[#a9572d]" />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    autoComplete="new-password"
                    className={inputClass}
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="text-gray-400 hover:text-[#a9572d]"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* REGISTER BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="group mt-3 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#a9572d] py-4 font-bold text-white shadow-lg shadow-[#a9572d]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#874323] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create My Account"}

                {!loading && (
                  <FaArrowRight className="transition group-hover:translate-x-1" />
                )}
              </button>

            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#a9572d] hover:underline"
              >
                Login Now
              </Link>
            </p>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400">
              <FaCheck className="text-[#638d50]" />
              <span>Building a greener tomorrow, together.</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
