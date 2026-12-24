
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCommentDots,
  FaPaperPlane,
  FaHouse,
  FaCircleCheck,
  FaLeaf,
} from "react-icons/fa6";

const API_URL = "http://localhost:8082/api/contacts";

const ContactForm = ({ propertyName: propPropertyName = "" }) => {
  const location = useLocation();

  const selectedProperty =
    propPropertyName || location.state?.propertyName || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: selectedProperty ? "Property Enquiry" : "",
    propertyName: selectedProperty,
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (selectedProperty) {
      setFormData((prev) => ({
        ...prev,
        propertyName: selectedProperty,
        subject: prev.subject || "Property Enquiry",
      }));
    }
  }, [selectedProperty]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const phoneRegex = /^\+?[0-9 ]{10,15}$/;

    if (!phoneRegex.test(formData.phone.trim())) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject.trim(),
          propertyName: formData.propertyName.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ||
            result?.error ||
            "Unable to submit your enquiry. Please try again."
        );
      }

      setSuccessMessage(
        "Your enquiry has been submitted successfully!"
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        propertyName: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#e5e7df] bg-[#fafbf8] py-2 pl-10 pr-3 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-green-300 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100";

  const iconClass =
    "absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400";

  return (
    <section
      id="contact-form"
      className="flex items-center justify-center bg-[#f7f9f5] px-3 py-2 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto w-full max-w-2xl overflow-hidden rounded-xl border border-[#e6eadf] bg-white shadow-xl shadow-green-900/5"
      >
        {/* Header */}
        <div className="border-b border-[#edf0e9] bg-gradient-to-r from-[#f0f6ed] to-[#fafbf8] px-4 py-2 text-center sm:px-6">
          <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-xl bg-green-100 text-base text-green-700">
            <FaLeaf />
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[3px] text-green-700">
            Contact Us
          </p>

          <h2 className="mt-1 font-serif text-xl font-bold text-[#263b2d]">
            Send Us a Message
          </h2>

          <p className="mx-auto mt-1 max-w-lg text-xs leading-4 text-gray-500">
            Have a question or property enquiry? Contact our team.
          </p>
        </div>

        {/* Form */}
        <div className="p-3 sm:p-4">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaUser className={iconClass} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaEnvelope className={iconClass} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    maxLength={150}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaPhone className={iconClass} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    maxLength={15}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Subject <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaCommentDots className={iconClass} />
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select Subject</option>
                    <option value="Property Enquiry">Property Enquiry</option>
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Site Visit">Site Visit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Property Name
                </label>
                <div className="relative">
                  <FaHouse className={iconClass} />
                  <input
                    type="text"
                    name="propertyName"
                    value={formData.propertyName}
                    onChange={handleChange}
                    placeholder="Enter property name (optional)"
                    maxLength={150}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={2}
                  maxLength={1000}
                  required
                  className="w-full resize-none rounded-lg border border-[#e5e7df] bg-[#fafbf8] px-3 py-2 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-green-300 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
                />
                <p className="mt-1 text-right text-[10px] text-gray-400">
                  {formData.message.length}/1000
                </p>
              </div>
            </div>

            <AnimatePresence>
              {successMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-2 text-xs font-medium text-green-700"
                >
                  <FaCircleCheck className="shrink-0 text-base" />
                  {successMessage}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 rounded-lg border border-red-200 bg-red-50 p-2 text-xs font-medium text-red-600"
                >
                  {errorMessage}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.01 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-900/15 transition-colors duration-300 hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Enquiry"}
              {!loading && <FaPaperPlane />}
            </motion.button>

            <p className="mt-1 text-center text-[10px] text-gray-400">
              Thank you for choosing Eco-Friendly Home.
            </p>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactForm;
