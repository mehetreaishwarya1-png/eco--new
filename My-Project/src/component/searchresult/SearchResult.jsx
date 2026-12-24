
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  FaHouse,
  FaLocationDot,
  FaLeaf,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa6";

const API_BASE_URL = "http://localhost:8082";

function SearchResult() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedProperties, setSavedProperties] = useState([]);

  // Get current logged-in user
  const getCurrentUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  };

  const currentUser = getCurrentUser();

  const savedPropertiesKey = currentUser?.email
    ? `ecoSavedProperties_${currentUser.email.toLowerCase()}`
    : null;

  // Load saved properties
  useEffect(() => {
    if (!savedPropertiesKey) {
      setSavedProperties([]);
      return;
    }

    try {
      const saved = JSON.parse(
        localStorage.getItem(savedPropertiesKey) || "[]"
      );

      setSavedProperties(Array.isArray(saved) ? saved : []);
    } catch {
      setSavedProperties([]);
    }
  }, [savedPropertiesKey]);

  // Convert image path into URL
  const getImageUrl = (path) => {
    if (!path) return "";

    const cleanPath = String(path).replace(/\\/g, "/");

    if (
      cleanPath.startsWith("http://") ||
      cleanPath.startsWith("https://")
    ) {
      return cleanPath;
    }

    return `${API_BASE_URL}/${cleanPath.replace(/^\/+/, "")}`;
  };

  // Get all images of property
  const getPropertyImages = (property) => {
    if (
      Array.isArray(property.imagePaths) &&
      property.imagePaths.length > 0
    ) {
      return property.imagePaths.filter(Boolean);
    }

    // Support old single-image properties
    if (property.imagePath) {
      return [property.imagePath];
    }

    return [];
  };

  // Fetch properties
  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/properties`
      );

      if (!response.ok) {
        throw new Error("Failed to load properties");
      }

      const data = await response.json();

      setProperties(Array.isArray(data) ? data : []);

      console.log("Properties received:", data);
    } catch (err) {
      console.error("Property Error:", err);
      setError(
        "Unable to load properties. Please check backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Save / Remove property
  const handleSaveProperty = (property) => {
    const token = localStorage.getItem("token");

    if (!token || !savedPropertiesKey) {
      alert("Please login to save properties.");
      navigate("/login");
      return;
    }

    const alreadySaved = savedProperties.some(
      (item) => String(item.id) === String(property.id)
    );

    let updatedProperties;

    if (alreadySaved) {
      updatedProperties = savedProperties.filter(
        (item) => String(item.id) !== String(property.id)
      );

      alert("Property removed from Saved Properties.");
    } else {
      updatedProperties = [...savedProperties, property];

      alert("Property saved successfully!");
    }

    setSavedProperties(updatedProperties);

    localStorage.setItem(
      savedPropertiesKey,
      JSON.stringify(updatedProperties)
    );

    window.dispatchEvent(
      new Event("savedPropertiesUpdated")
    );
  };

  // Search filters
  const location = searchParams.get("location") || "";
  const propertyType = searchParams.get("type") || "";

  const showAll = searchParams.get("all") === "true";

  // Filter properties
  const filteredProperties = properties.filter((item) => {
    if (showAll) return true;

    const matchesLocation =
      !location ||
      (item.location || "")
        .toLowerCase()
        .includes(location.toLowerCase());

    const matchesType =
      !propertyType ||
      propertyType.toLowerCase() === "all properties" ||
      (item.type || "").toLowerCase() ===
        propertyType.toLowerCase();

    return matchesLocation && matchesType;
  });

  // Open property details
  const openProperty = (id) => {
    navigate(`/property/${id}`);
  };

  // View all properties
  const handleViewAll = () => {
    navigate("/search?all=true");
  };

  return (
    <div className="min-h-screen bg-[#f7f4ef]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-[#123d2b] to-green-900 px-5 py-20 text-center sm:px-8">

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-lime-400/10 blur-3xl"></div>

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-green-300/10 blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-white/10 px-5 py-2 text-sm font-semibold text-lime-300">
            <FaLeaf />
            ECO-FRIENDLY LIVING
          </div>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Explore Our
            <span className="mt-2 block text-lime-400">
              Eco-Friendly Homes
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-green-100/80 sm:text-base">
            Discover beautiful properties designed for comfortable,
            healthy and sustainable living.
          </p>
        </motion.div>
      </section>

      {/* PROPERTY SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">

          <div>
            <p className="font-semibold uppercase tracking-[2px] text-[#a9572d]">
              Find Your Dream Home
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#352a20]">
              Available Properties
            </h2>

            {location && !showAll && (
              <p className="mt-2 text-gray-500">
                Location: {location}
              </p>
            )}
          </div>

          {!loading && !error && (
            <p className="rounded-full bg-green-100 px-5 py-2 font-semibold text-green-800">
              {filteredProperties.length} Properties Found
            </p>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="py-20 text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-green-800"></div>

            <p className="mt-5 font-semibold text-gray-600">
              Loading Properties...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center">
            <p className="font-semibold text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchProperties}
              className="mt-5 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* NO PROPERTIES */}
        {!loading && !error && filteredProperties.length === 0 && (
          <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm">
            <FaHouse className="mx-auto text-5xl text-gray-300" />

            <h3 className="mt-5 text-2xl font-bold text-[#352a20]">
              No Properties Found
            </h3>

            <p className="mt-3 text-gray-600">
              No properties match your search.
              Explore all available properties.
            </p>

            <button
              type="button"
              onClick={handleViewAll}
              className="mt-6 rounded-lg bg-[#a9572d] px-7 py-3 font-bold text-white transition hover:bg-[#874321]"
            >
              View All Properties
            </button>
          </div>
        )}

        {/* PROPERTY CARDS */}
        {!loading && !error && filteredProperties.length > 0 && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProperties.map((item, index) => {
              const isSaved = savedProperties.some(
                (saved) =>
                  String(saved.id) === String(item.id)
              );

              const images = getPropertyImages(item);
              const firstImage = images[0];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -7 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl"
                >

                  {/* PROPERTY IMAGE */}
                  <div className="relative h-64 overflow-hidden bg-gray-100">

                    {/* Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                      <FaHouse className="text-6xl" />
                    </div>

                    {/* First Property Image */}
                    {firstImage && (
                      <img
                        src={getImageUrl(firstImage)}
                        alt={item.title || "Property"}
                        loading="lazy"
                        onError={(e) => {
                          console.error(
                            "Image loading failed:",
                            e.currentTarget.src
                          );

                          e.currentTarget.style.display = "none";
                        }}
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    )}

                    {/* Open Property */}
                    <div
                      onClick={() => openProperty(item.id)}
                      onKeyDown={(e) => {
                        if (
                          e.key === "Enter" ||
                          e.key === " "
                        ) {
                          e.preventDefault();
                          openProperty(item.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className="absolute inset-0 cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>

                      <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-4 py-2 text-xs font-bold text-green-950">
                        <FaLeaf className="mr-1 inline" />
                        Eco Friendly
                      </span>

                      {images.length > 1 && (
                        <span className="absolute bottom-14 right-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                          {images.length} Photos
                        </span>
                      )}

                      <p className="absolute bottom-4 left-4 font-semibold text-white">
                        <FaLocationDot className="mr-2 inline text-lime-300" />
                        {item.location || "Location unavailable"}
                      </p>
                    </div>

                    {/* SAVE PROPERTY BUTTON */}
                    <button
                      type="button"
                      onClick={() => handleSaveProperty(item)}
                      title={
                        isSaved
                          ? "Remove from Saved Properties"
                          : "Save Property"
                      }
                      aria-label={
                        isSaved
                          ? "Remove saved property"
                          : "Save property"
                      }
                      className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-red-50"
                    >
                      <FaHeart
                        className={`text-2xl transition ${
                          isSaved
                            ? "text-red-500"
                            : "text-gray-500"
                        }`}
                      />
                    </button>

                  </div>

                  {/* PROPERTY DETAILS */}
                  <div className="p-5">

                    <h3 className="text-xl font-bold text-[#352a20]">
                      {item.title || "Untitled Property"}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-[#a9572d]">
                      {item.type || "Property"}
                    </p>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
                      {item.description || "No description available."}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">

                      <div>
                        <p className="text-xs text-gray-500">
                          Property Price
                        </p>

                        <p className="mt-1 text-lg font-extrabold text-[#a9572d]">
                          ₹ {Number(item.price || 0).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openProperty(item.id)}
                        className="flex items-center gap-2 rounded-lg bg-[#352a20] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a9572d]"
                      >
                        View Details
                        <FaArrowRight />
                      </button>

                    </div>
                  </div>

                </motion.article>
              );
            })}

          </div>
        )}

        {/* SHOW ALL BUTTON */}
        {!loading &&
          !error &&
          !showAll &&
          (location || propertyType) && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={handleViewAll}
                className="rounded-lg border-2 border-[#a9572d] px-8 py-3 font-bold text-[#a9572d] transition hover:bg-[#a9572d] hover:text-white"
              >
                View All Properties
              </button>
            </div>
          )}

      </section>
    </div>
  );
}

export default SearchResult;
