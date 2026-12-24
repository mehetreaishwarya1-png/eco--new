
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaLocationDot,
  FaLeaf,
  FaArrowLeft,
  FaCircleCheck,
  FaHouse,
  FaIndianRupeeSign,
  FaImage,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";

import EnquiryPopup from "../contact/EnquiryPopup";

const API_URL = "http://localhost:8082/api/properties";
const BACKEND_URL = "http://localhost:8082";
const DEFAULT_IMAGE = "/house3.jpg";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showEnquiry, setShowEnquiry] = useState(false);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  // FETCH PROPERTY DETAILS
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        setError("");
        setProperty(null);
        setSelectedImageIndex(0);
        setImageError(false);

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
          throw new Error("Property not found.");
        }

        const data = await response.json();

        console.log("Property Details:", data);

        setProperty(data);
      } catch (err) {
        console.error("Property Error:", err);
        setError(err.message || "Unable to load property details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProperty();
    }
  }, [id]);

  // GET ALL PROPERTY IMAGES
  const getPropertyImages = (data) => {
    if (Array.isArray(data.imagePaths) && data.imagePaths.length > 0) {
      return data.imagePaths.filter(
        (image) => typeof image === "string" && image.trim() !== ""
      );
    }

    // OLD SINGLE IMAGE SUPPORT
    const oldImage =
      data.imagePath ||
      data.image_path ||
      data.image ||
      data.imageUrl ||
      data.imageURL;

    return oldImage ? [oldImage] : [];
  };

  // IMAGE URL
  const getImageUrl = (imagePath) => {
    if (!imagePath || typeof imagePath !== "string") {
      return DEFAULT_IMAGE;
    }

    let path = imagePath.trim().replace(/\\/g, "/");

    if (!path) return DEFAULT_IMAGE;

    if (
      path.startsWith("http://") ||
      path.startsWith("https://") ||
      path.startsWith("data:")
    ) {
      return path;
    }

    // Handle absolute Windows path
    const uploadsIndex = path.toLowerCase().lastIndexOf("/uploads/");

    if (uploadsIndex !== -1) {
      path = path.substring(uploadsIndex);
    } else if (path.toLowerCase().startsWith("uploads/")) {
      path = `/${path}`;
    } else if (!path.startsWith("/")) {
      path = `/uploads/${path}`;
    }

    // Frontend public images
    if (!path.startsWith("/uploads/")) {
      return path;
    }

    return `${BACKEND_URL}${path}`;
  };

  const images = property ? getPropertyImages(property) : [];

  const currentImage = images.length
    ? getImageUrl(images[selectedImageIndex] || images[0])
    : DEFAULT_IMAGE;

  // NEXT IMAGE
  const nextImage = () => {
    if (images.length <= 1) return;

    setImageError(false);

    setSelectedImageIndex((previous) =>
      (previous + 1) % images.length
    );
  };

  // PREVIOUS IMAGE
  const previousImage = () => {
    if (images.length <= 1) return;

    setImageError(false);

    setSelectedImageIndex((previous) =>
      (previous - 1 + images.length) % images.length
    );
  };

  // SELECT THUMBNAIL
  const selectImage = (index) => {
    setSelectedImageIndex(index);
    setImageError(false);
  };

  // CHECK LOGIN BEFORE ENQUIRY
  const handleEnquiry = () => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          action: "enquiry",
          propertyId: id,
        },
      });
      return;
    }

    try {
      const userData = JSON.parse(user);

      const role = String(userData.role || "")
        .toUpperCase()
        .replace(/^ROLE_/, "");

      if (role !== "USER") {
        alert("Only user accounts can submit property enquiries.");
        return;
      }

      setShowEnquiry(true);
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login", {
        state: {
          from: location.pathname,
          action: "enquiry",
          propertyId: id,
        },
      });
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f8f0]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-green-800"></div>

          <p className="mt-5 font-semibold text-green-900">
            Loading Property Details...
          </p>
        </div>
      </div>
    );
  }

  // ERROR
  if (error || !property) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f8f0] px-5 text-center">
        <FaHouse className="text-6xl text-green-800" />

        <h2 className="mt-5 text-3xl font-bold text-green-950">
          Property Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          {error || "Property details are not available."}
        </p>

        <button
          onClick={() => navigate("/search")}
          className="mt-6 rounded-xl bg-green-800 px-7 py-3 font-bold text-white hover:bg-green-950"
        >
          Back to Properties
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f5f8f0] to-white px-4 py-10 md:px-10">

      <div className="mx-auto max-w-7xl">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/search")}
          className="mb-7 flex items-center gap-3 font-bold text-green-800 hover:text-green-950"
        >
          <FaArrowLeft />
          Back to Properties
        </button>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl bg-white shadow-xl"
        >

          {/* PROFESSIONAL IMAGE GALLERY */}
          <div className="relative h-[320px] overflow-hidden bg-gray-200 sm:h-[420px] md:h-[560px]">

            {/* BLURRED BACKGROUND IMAGE */}
            {!imageError && (
              <img
                src={currentImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
              />
            )}

            {/* BACKGROUND OVERLAY */}
            <div className="absolute inset-0 bg-black/20"></div>

            {/* MAIN IMAGE - FULL IMAGE VISIBLE */}
            {!imageError ? (
              <img
                key={currentImage}
                src={currentImage}
                alt={property.title || "Property"}
                onError={() => {
                  console.error("Image failed:", currentImage);
                  setImageError(true);
                }}
                className="absolute inset-0 z-[1] h-full w-full object-contain p-1 transition duration-500"
              />
            ) : (
              <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center text-white">
                <FaImage className="text-6xl" />
                <p className="mt-3 font-semibold">
                  Property image not available
                </p>
              </div>
            )}

            {/* PROPERTY TYPE */}
            <div className="absolute left-5 top-5 z-10 rounded-full bg-white px-5 py-3 font-bold text-green-900 shadow-lg">
              <FaLeaf className="mr-2 inline text-green-700" />
              {property.type || "Property"}
            </div>

            {/* IMAGE COUNT */}
            <div className="absolute bottom-5 right-5 z-10 rounded-full bg-black/75 px-5 py-2 text-sm font-semibold text-white">
              {images.length > 0 ? selectedImageIndex + 1 : 0} / {images.length} Photos
            </div>

            {/* PREVIOUS BUTTON */}
            {images.length > 1 && (
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous image"
                className="absolute left-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-950 shadow-xl transition hover:scale-110 hover:bg-green-100"
              >
                <FaChevronLeft />
              </button>
            )}

            {/* NEXT BUTTON */}
            {images.length > 1 && (
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-950 shadow-xl transition hover:scale-110 hover:bg-green-100"
              >
                <FaChevronRight />
              </button>
            )}
          </div>

          {/* IMAGE THUMBNAILS */}
          {images.length > 1 && (
            <div className="border-b border-gray-100 bg-white px-5 py-5">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
                Property Photos ({images.length})
              </h3>

              <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => selectImage(index)}
                    className={`h-24 w-36 flex-shrink-0 overflow-hidden rounded-xl border-[3px] transition ${
                      selectedImageIndex === index
                        ? "border-green-700 shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={getImageUrl(image)}
                      alt={`Property photo ${index + 1}`}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.opacity = "0.2";
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PROPERTY CONTENT */}
          <div className="grid gap-10 p-6 md:grid-cols-3 md:p-12">

            {/* LEFT CONTENT */}
            <div className="md:col-span-2">

              <p className="flex items-center gap-2 font-semibold text-green-700">
                <FaLocationDot />
                {property.location || "Location not available"}
              </p>

              <h1 className="mt-4 text-3xl font-black text-green-950 md:text-5xl">
                {property.title || "Untitled Property"}
              </h1>

              {/* DESCRIPTION */}
              <div className="mt-8 border-t border-gray-100 pt-8">
                <h2 className="text-2xl font-bold text-green-950">
                  About This Property
                </h2>

                <p className="mt-4 whitespace-pre-line text-lg leading-8 text-gray-600">
                  {property.description || "No description available."}
                </p>
              </div>

              {/* FEATURES */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                <div className="rounded-2xl bg-green-50 p-6">
                  <FaHouse className="text-3xl text-green-700" />

                  <p className="mt-4 text-sm text-gray-500">
                    Property Type
                  </p>

                  <h3 className="mt-1 font-bold text-green-950">
                    {property.type || "Not specified"}
                  </h3>
                </div>

                <div className="rounded-2xl bg-green-50 p-6">
                  <FaCircleCheck className="text-3xl text-green-700" />

                  <p className="mt-4 text-sm text-gray-500">
                    Property Location
                  </p>

                  <h3 className="mt-1 font-bold text-green-950">
                    {property.location || "Not specified"}
                  </h3>
                </div>

              </div>
            </div>

            {/* PRICE CARD */}
            <div>
              <div className="sticky top-24 rounded-3xl bg-green-950 p-7 text-white shadow-xl">

                <p className="text-sm text-green-200">
                  Property Price
                </p>

                <h2 className="mt-3 flex items-center text-3xl font-black">
                  <FaIndianRupeeSign className="mr-1 text-2xl" />
                  {Number(property.price || 0).toLocaleString("en-IN")}
                </h2>

                <div className="my-6 border-t border-white/20"></div>

                <p className="flex items-center gap-2 text-green-100">
                  <FaLocationDot />
                  {property.location || "Location not available"}
                </p>

                {/* ENQUIRY BUTTON */}
                <button
                  type="button"
                  onClick={handleEnquiry}
                  className="mt-8 w-full rounded-xl bg-white px-5 py-4 font-bold text-green-950 transition hover:bg-green-100"
                >
                  Enquire About This Property
                </button>

                <p className="mt-5 text-center text-xs text-green-200">
                  <FaLeaf className="mr-1 inline" />
                  Live Green, Live Better
                </p>

              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* ENQUIRY POPUP */}
      <EnquiryPopup
        isOpen={showEnquiry}
        propertyName={property.title || ""}
        onClose={() => setShowEnquiry(false)}
      />

    </section>
  );
}

export default PropertyDetails;
