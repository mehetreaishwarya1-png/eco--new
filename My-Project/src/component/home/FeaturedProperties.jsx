
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSearchParams, Link } from "react-router-dom";

import {
  FaArrowRight,
  FaLocationDot,
  FaLeaf,
  FaHeart,
} from "react-icons/fa6";

const API_BASE_URL = "http://localhost:8082";
const API_URL = `${API_BASE_URL}/api/properties`;

// Saved Properties Key
const getSavedPropertiesKey = (email) =>
  `ecoSavedProperties_${email.toLowerCase()}`;

// Get Property Image URL
const getImageUrl = (imagePaths) => {
  if (!imagePaths) {
    return "/house3.jpg";
  }

  // API returns imagePaths as an array
  const imagePath = Array.isArray(imagePaths)
    ? imagePaths[0]
    : imagePaths;

  if (!imagePath) {
    return "/house3.jpg";
  }

  if (imagePath.startsWith("http")) {
    return imagePath;
  }

  return `${API_BASE_URL}${
    imagePath.startsWith("/") ? "" : "/"
  }${imagePath}`;
};

const FeaturedProperties = () => {
  const [searchParams] = useSearchParams();

  const [properties, setProperties] = useState([]);
  const [savedProperties, setSavedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const locationFilter = searchParams.get("location") || "";
  const typeFilter = searchParams.get("type") || "";

  // Current User
  const currentUser = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch {
      return null;
    }
  })();

  const savedKey = currentUser?.email
    ? getSavedPropertiesKey(currentUser.email)
    : null;

  // Fetch Properties from Backend
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch properties.");
        }

        const data = await response.json();

        console.log("Properties received:", data);

        setProperties(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Property error:", err);
        setError("Properties could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // Load Saved Properties
  useEffect(() => {
    if (!savedKey) {
      setSavedProperties([]);
      return;
    }

    try {
      const saved = JSON.parse(
        localStorage.getItem(savedKey) || "[]"
      );

      setSavedProperties(
        Array.isArray(saved) ? saved : []
      );
    } catch {
      setSavedProperties([]);
    }
  }, [savedKey]);

  // Save / Remove Property
  const handleSaveProperty = (property) => {
    const token = localStorage.getItem("token");

    if (!token || !savedKey) {
      alert("Please login to save properties.");
      return;
    }

    const alreadySaved = savedProperties.some(
      (item) => String(item.id) === String(property.id)
    );

    const updatedProperties = alreadySaved
      ? savedProperties.filter(
          (item) => String(item.id) !== String(property.id)
        )
      : [...savedProperties, property];

    setSavedProperties(updatedProperties);

    localStorage.setItem(
      savedKey,
      JSON.stringify(updatedProperties)
    );
  };

  // Filter Properties
  const filteredProperties = properties.filter((property) => {
    const matchesLocation = locationFilter
      ? property.location
          ?.toLowerCase()
          .includes(locationFilter.toLowerCase())
      : true;

    const matchesType = typeFilter
      ? property.type
          ?.toLowerCase()
          .includes(typeFilter.toLowerCase())
      : true;

    return matchesLocation && matchesType;
  });

  // Loading
  if (loading) {
    return (
      <div className="py-20 text-center text-lg text-gray-600">
        Loading properties...
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="py-20 text-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <section className="bg-[#f8f6f2] px-5 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <p className="mb-3 flex items-center gap-2 font-semibold uppercase tracking-widest text-[#a9572d]">
              <FaLeaf />
              Eco Friendly Homes
            </p>

            <h2 className="text-3xl font-bold text-[#352a20] md:text-4xl">
              Featured Properties
            </h2>

            <p className="mt-3 text-gray-600">
              Find your perfect sustainable home.
            </p>
          </div>

          <Link
            to="/search"
            className="flex items-center gap-2 font-semibold text-[#a9572d] transition hover:gap-4"
          >
            View All Properties
            <FaArrowRight />
          </Link>

        </div>

        {/* Properties */}
        {filteredProperties.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">

            <h3 className="text-xl font-semibold text-gray-800">
              No Properties Found
            </h3>

            <p className="mt-2 text-gray-500">
              Please try another search.
            </p>

          </div>
        ) : (

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProperties.map((property) => {

              const isSaved = savedProperties.some(
                (item) =>
                  String(item.id) === String(property.id)
              );

              return (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
                >

                  {/* Property Image */}
                  <div className="relative h-64">

                    <img
                      src={getImageUrl(property.imagePaths)}
                      alt={property.title || "Property"}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/house3.jpg";
                      }}
                      className="h-full w-full object-cover"
                    />

                    {/* HEART BUTTON */}
                    <button
                      type="button"
                      onClick={() => handleSaveProperty(property)}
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
                      className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-red-50"
                    >
                      <FaHeart
                        className={`text-2xl ${
                          isSaved
                            ? "text-red-500"
                            : "text-gray-500"
                        }`}
                      />
                    </button>

                    {/* Property Type */}
                    <span className="absolute bottom-4 left-4 z-10 rounded-full bg-[#a9572d] px-4 py-2 text-sm font-semibold text-white">
                      {property.type || "Property"}
                    </span>

                  </div>

                  {/* Property Details */}
                  <div className="p-6">

                    <h3 className="mb-3 text-xl font-bold text-[#352a20]">
                      {property.title || property.name || "Eco Home"}
                    </h3>

                    <p className="mb-4 flex items-center gap-2 text-gray-600">
                      <FaLocationDot className="text-[#a9572d]" />

                      {property.location || "Location not available"}
                    </p>

                    <p className="mb-5 text-2xl font-bold text-[#a9572d]">
                      {property.price != null
                        ? `₹ ${Number(property.price).toLocaleString("en-IN")}`
                        : "Price on request"}
                    </p>

                    <Link
                      to={`/property/${property.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#352a20] px-5 py-3 font-semibold text-white transition hover:bg-[#a9572d]"
                    >
                      View Details
                      <FaArrowRight />
                    </Link>

                  </div>

                </motion.div>
              );
            })}

          </div>
        )}

      </div>
    </section>
  );
};

export default FeaturedProperties;
