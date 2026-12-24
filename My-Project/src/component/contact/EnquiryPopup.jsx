
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCommentDots,
  FaPaperPlane,
  FaHouse,
  FaXmark
} from "react-icons/fa6";

const API_URL = "http://localhost:8082/api/contacts";

function EnquiryPopup({ isOpen, onClose, propertyName = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });
      setSuccess("");
      setError("");
    }
  }, [isOpen, propertyName]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login first to submit an enquiry.");
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: propertyName
            ? `Enquiry for ${propertyName}`
            : "Website Inquiry",
          propertyName: propertyName,
          message: formData.message.trim()
        })
      });

      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(
          responseText || `Server Error: ${response.status}`
        );
      }

      setSuccess("Your enquiry submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

      setTimeout(() => {
        setSuccess("");
        onClose();
      }, 2000);

    } catch (err) {
      console.error("Enquiry Submit Error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to server. Please check your backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (!loading) onClose();
          }}
        >
          <motion.div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-green-800 px-6 py-5 text-white">
              <div>
                <h2 className="text-2xl font-bold">Send Enquiry</h2>
                <p className="mt-1 text-sm text-green-100">
                  Get in touch with us
                </p>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={onClose}
                className="rounded-full p-2 hover:bg-white/20 disabled:opacity-50"
              >
                <FaXmark size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              {propertyName && (
                <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-800">
                  <FaHouse />
                  <span className="font-medium">{propertyName}</span>
                </div>
              )}

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Full Name
                </label>
                <div className="flex items-center rounded-lg border border-gray-300 px-3">
                  <FaUser className="text-green-700" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full p-3 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Email Address
                </label>
                <div className="flex items-center rounded-lg border border-gray-300 px-3">
                  <FaEnvelope className="text-green-700" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full p-3 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="flex items-center rounded-lg border border-gray-300 px-3">
                  <FaPhone className="text-green-700" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    className="w-full p-3 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Message
                </label>
                <div className="flex items-start rounded-lg border border-gray-300 px-3">
                  <FaCommentDots className="mt-4 text-green-700" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your enquiry..."
                    rows="3"
                    required
                    className="w-full resize-none p-3 outline-none"
                  />
                </div>
              </div>

              {success && (
                <p className="rounded-lg bg-green-100 p-3 text-center text-green-800">
                  {success}
                </p>
              )}

              {error && (
                <p className="rounded-lg bg-red-100 p-3 text-center text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !!success}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-800 py-3 font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaPaperPlane />
                {loading
                  ? "Submitting..."
                  : success
                    ? "Submitted Successfully"
                    : "Submit Enquiry"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EnquiryPopup;
