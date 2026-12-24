
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FaHouse,
  FaMagnifyingGlass,
  FaLocationDot,
  FaArrowRight,
  FaLeaf,
  FaCheck,
  FaSeedling,
  FaPlay,
} from "react-icons/fa6";

const API_BASE_URL = "http://localhost:8082";
const API_URL = `${API_BASE_URL}/api/properties`;

// Image URL Function
const getImageUrl = (imagePath, propertyId) => {
  if (!imagePath || !imagePath.trim()) {
    return "/house3.jpg";
  }

  let imageUrl = "";

  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://")
  ) {
    imageUrl = imagePath;
  } else if (imagePath.startsWith("/uploads/")) {
    imageUrl = `${API_BASE_URL}${imagePath}`;
  } else if (imagePath.startsWith("uploads/")) {
    imageUrl = `${API_BASE_URL}/${imagePath}`;
  } else if (imagePath.startsWith("/")) {
    imageUrl = imagePath;
  } else {
    imageUrl = `/${imagePath}`;
  }

  // Cache refresh
  if (imageUrl.includes("/uploads/")) {
    const separator = imageUrl.includes("?") ? "&" : "?";
    imageUrl += `${separator}propertyId=${propertyId}`;
  }

  return imageUrl;
};

function HeroSection() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("All Properties");

  const [searchResults, setSearchResults] = useState([]);
  const [searchMessage, setSearchMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // SEARCH PROPERTIES
  const handleSearch = async (e) => {
    e.preventDefault();

    const city = location.trim();

    if (!city) {
      alert("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setHasSearched(true);
      setSearchResults([]);
      setSearchMessage("");

      const params = new URLSearchParams({
        location: city,
      });

      if (propertyType !== "All Properties") {
        params.append("type", propertyType);
      }

      const url = `${API_URL}/search?${params.toString()}`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();

      const properties = Array.isArray(data) ? data : [];

      setSearchResults(properties);

      console.log("Search Results:", properties);

      properties.forEach((property) => {
        console.log(
          `Property ${property.id} Image:`,
          getImageUrl(property.imagePath, property.id)
        );
      });

      setSearchMessage(
        `${properties.length} properties found in ${city}.`
      );

    } catch (error) {
      console.error("Search Error:", error);

      setSearchResults([]);
      setSearchMessage(
        "Unable to connect to the server. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // EXPLORE PROPERTIES
  const handleExplore = () => {
    navigate("/search");
  };

  // DISCOVER MORE
  const handleDiscoverMore = () => {
    navigate("/search");
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="overflow-hidden bg-[#f7f8f2]">

      {/* HERO SECTION */}
      <div className="relative flex min-h-[680px] items-center overflow-hidden md:min-h-[760px]">

        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-house.jpg')" }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />

        <motion.div
          animate={{ y: [0, -25, 0], x: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-lime-300/20 blur-3xl"
        />

        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-green-300/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 md:px-10">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.18 },
              },
            }}
            className="max-w-3xl"
          >

            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm text-white shadow-lg backdrop-blur-xl"
            >
              <FaLeaf className="text-lime-300" />
              <span>Thoughtful Design. Sustainable Living.</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mb-7 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Find Your Perfect
              <br />
              <span className="bg-gradient-to-r from-lime-200 via-lime-300 to-green-400 bg-clip-text text-transparent">
                Eco-Friendly Home.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-9 max-w-2xl text-base leading-8 text-white/85 sm:text-lg md:text-xl"
            >
              Discover beautiful interiors and sustainable homes designed
              to bring comfort, elegance, and nature into your everyday life.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4"
            >

              <motion.button
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={handleExplore}
                className="group flex items-center gap-3 rounded-full bg-lime-300 px-7 py-4 font-semibold text-gray-900 shadow-xl shadow-lime-900/20 transition-colors hover:bg-white"
              >
                Explore Properties
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={handleDiscoverMore}
                className="flex items-center gap-3 rounded-full border border-white/50 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-gray-900"
              >
                <FaPlay className="text-xs" />
                Discover More
              </motion.button>

            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-white/90"
            >
              <span className="flex items-center gap-2">
                <FaCheck className="text-lime-300" />
                Modern Design
              </span>

              <span className="flex items-center gap-2">
                <FaCheck className="text-lime-300" />
                Eco-Friendly Spaces
              </span>

              <span className="flex items-center gap-2">
                <FaCheck className="text-lime-300" />
                Quality Living
              </span>
            </motion.div>

          </motion.div>
        </div>

        {/* LIFESTYLE CARD */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 right-10 hidden w-72 rounded-3xl border border-white/40 bg-white/90 p-6 shadow-2xl backdrop-blur-xl lg:block"
        >

          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-2xl text-green-800"
          >
            <FaSeedling />
          </motion.div>

          <h3 className="mb-2 text-xl font-bold text-gray-900">
            Live Naturally
          </h3>

          <p className="text-sm leading-6 text-gray-600">
            Beautiful spaces where modern comfort meets natural living.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-800">
            <FaLeaf />
            Better Living, Greener Future
          </div>

        </motion.div>

      </div>

      {/* SEARCH FORM */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="relative z-20 mx-auto mt-8 w-[92%] max-w-6xl pb-8 md:mt-12"
      >

        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 items-center gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-2xl shadow-gray-900/10 sm:grid-cols-2 md:grid-cols-4 md:gap-3 md:rounded-full md:p-4"
        >

          {/* LOCATION */}
          <div className="flex items-center gap-3 border-b border-gray-200 pb-4 sm:border-b-0 md:border-r md:px-4 md:pb-0">

            <FaLocationDot className="text-xl text-green-700" />

            <div className="w-full">
              <label
                htmlFor="property-location"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                Location
              </label>

              <input
                id="property-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city name"
                autoComplete="off"
                className="w-full bg-transparent text-sm font-semibold text-gray-800 outline-none"
              />
            </div>
          </div>

          {/* PROPERTY TYPE */}
          <div className="flex items-center gap-3 border-b border-gray-200 pb-4 sm:border-b-0 md:border-r md:px-4 md:pb-0">

            <FaHouse className="text-xl text-green-700" />

            <div className="w-full">
              <label
                htmlFor="property-type"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                Property Type
              </label>

              <select
                id="property-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-semibold text-gray-800 outline-none"
              >
                <option value="All Properties">All Properties</option>
                <option value="Eco Friendly Home">
                  Eco Friendly Home
                </option>
                <option value="Eco Friendly Villa">
                  Eco Friendly Villa
                </option>
                <option value="Premium Eco Friendly Villa">
                  Premium Eco Friendly Villa
                </option>
              </select>
            </div>
          </div>

          {/* LIFESTYLE */}
          <div className="hidden items-center gap-3 px-4 md:flex">
            <FaLeaf className="text-xl text-green-700" />

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Your Lifestyle
              </p>

              <p className="text-sm font-semibold text-gray-800">
                Natural &amp; Modern
              </p>
            </div>
          </div>

          {/* SEARCH BUTTON */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-green-800 px-6 py-4 font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 md:py-5"
          >
            <FaMagnifyingGlass />
            {loading ? "Searching..." : "Search"}
          </motion.button>

        </form>
      </motion.div>

      {/* SEARCH RESULTS */}
      {hasSearched && (
        <div className="mx-auto w-[92%] max-w-6xl pb-16">

          <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl">
            Search Results
          </h2>

          {loading && (
            <p className="py-8 text-center text-lg text-green-800">
              Searching properties...
            </p>
          )}

          {!loading && searchMessage && (
            <p className="mb-6 text-gray-600">
              {searchMessage}
            </p>
          )}

          {!loading && searchResults.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {searchResults.map((property) => (
                <div
                  key={property.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* INDIVIDUAL PROPERTY IMAGE */}
                  <img
                    key={`${property.id}-${property.imagePath}`}
                    src={getImageUrl(
                      property.imagePath,
                      property.id
                    )}
                    alt={property.title || "Property"}
                    loading="lazy"
                    className="h-52 w-full object-cover"
                    onError={(e) => {
                      console.error(
                        "Search image failed:",
                        property.id,
                        property.imagePath
                      );

                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/house3.jpg";
                    }}
                  />

                  <div className="p-5">

                    <h3 className="mb-2 text-xl font-bold text-gray-900">
                      {property.title}
                    </h3>

                    <p className="mb-2 text-sm text-gray-500">
                      <FaLocationDot className="mr-2 inline text-green-700" />
                      {property.location}
                    </p>

                    <p className="mb-2 text-sm font-medium text-green-800">
                      {property.type}
                    </p>

                    <p className="mb-3 text-lg font-bold text-green-800">
                      ₹ {Number(property.price || 0).toLocaleString("en-IN")}
                    </p>

                    <p className="text-sm leading-6 text-gray-600">
                      {property.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(`/property/${property.id}`)}
                      className="mt-5 w-full rounded-xl bg-green-800 px-5 py-3 font-semibold text-white transition hover:bg-green-950"
                    >
                      View Details
                      <FaArrowRight className="ml-2 inline" />
                    </button>

                  </div>
                </div>
              ))}

            </div>
          )}

          {!loading && searchResults.length === 0 && (
            <div className="rounded-2xl bg-white p-8 text-center shadow">

              <FaMagnifyingGlass className="mx-auto mb-4 text-3xl text-gray-400" />

              <p className="font-semibold text-gray-700">
                No matching properties found.
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Try another location or property type.
              </p>

            </div>
          )}

        </div>
      )}

    </section>
  );
}

export default HeroSection;
