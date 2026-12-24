
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaLocationDot,
  FaTrash,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";

const API_BASE_URL = "http://localhost:8082";

const getImageUrl = (imagePath) => {
  if (!imagePath) return "/house3.jpg";

  if (imagePath.startsWith("http")) return imagePath;

  return `${API_BASE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
};

// Get all images of a property
const getPropertyImages = (property) => {
  let images = [];

  if (Array.isArray(property.imagePaths)) {
    images = property.imagePaths;
  } else if (Array.isArray(property.images)) {
    images = property.images;
  } else if (property.imagePath) {
    images = [property.imagePath];
  } else if (property.image) {
    images = [property.image];
  }

  return images.length > 0 ? images : ["/house3.jpg"];
};

const SavedProperties = () => {
  const navigate = useNavigate();

  const [savedProperties, setSavedProperties] = useState([]);
  const [imageIndexes, setImageIndexes] = useState({});

  const getSavedKey = () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");

      return user?.email
        ? `ecoSavedProperties_${user.email.toLowerCase()}`
        : null;
    } catch {
      return null;
    }
  };

  const loadSavedProperties = () => {
    const key = getSavedKey();

    if (!key) {
      setSavedProperties([]);
      return;
    }

    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");

      setSavedProperties(Array.isArray(data) ? data : []);
    } catch {
      setSavedProperties([]);
    }
  };

  useEffect(() => {
    loadSavedProperties();

    window.addEventListener("focus", loadSavedProperties);

    return () => {
      window.removeEventListener("focus", loadSavedProperties);
    };
  }, []);

  // Next image
  const nextImage = (id, total) => {
    setImageIndexes((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + 1) % total,
    }));
  };

  // Previous image
  const previousImage = (id, total) => {
    setImageIndexes((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) - 1 + total) % total,
    }));
  };

  // Remove saved property
  const removeProperty = (id) => {
    const key = getSavedKey();

    if (!key) return;

    const updated = savedProperties.filter(
      (property) => String(property.id) !== String(id)
    );

    localStorage.setItem(key, JSON.stringify(updated));

    setSavedProperties(updated);
  };

  if (savedProperties.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
        <FaHeart className="mx-auto mb-4 text-5xl text-gray-300" />

        <h3 className="text-xl font-bold text-[#352a20]">
          No Saved Properties
        </h3>

        <p className="mt-2 text-gray-500">
          You have not saved any properties yet.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-lg bg-[#a9572d] px-6 py-3 font-semibold text-white hover:bg-[#352a20]"
        >
          Explore Properties
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#352a20]">
            Saved Properties
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your favourite eco-friendly homes
          </p>
        </div>

        <span className="rounded-full bg-[#f8eee7] px-4 py-2 text-sm font-semibold text-[#a9572d]">
          {savedProperties.length} Saved
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {savedProperties.map((property) => {
          const images = getPropertyImages(property);

          const currentIndex =
            (imageIndexes[property.id] || 0) % images.length;

          return (
            <div
              key={property.id}
              className="overflow-hidden rounded-2xl border border-[#eee4d9] bg-white shadow-sm transition hover:shadow-lg"
            >
              {/* Image Slider */}
              <div className="group relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={getImageUrl(images[currentIndex])}
                  alt={property.title || "Property"}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/house3.jpg";
                  }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Remove Button */}
                <button
                  onClick={() => removeProperty(property.id)}
                  title="Remove Saved Property"
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md hover:bg-red-50"
                >
                  <FaTrash />
                </button>

                {/* Previous Arrow */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        previousImage(property.id, images.length)
                      }
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#352a20] shadow hover:bg-white"
                      aria-label="Previous image"
                    >
                      <FaChevronLeft />
                    </button>

                    {/* Next Arrow */}
                    <button
                      onClick={() =>
                        nextImage(property.id, images.length)
                      }
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#352a20] shadow hover:bg-white"
                      aria-label="Next image"
                    >
                      <FaChevronRight />
                    </button>

                    {/* Image Counter */}
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white">
                      {currentIndex + 1} / {images.length}
                    </span>
                  </>
                )}

                {images.length === 1 && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 text-xs text-white">
                    1 / 1
                  </span>
                )}
              </div>

              {/* Property Details */}
              <div className="p-5">
                <h3 className="mb-3 text-lg font-bold text-[#352a20]">
                  {property.title || property.name || "Eco Home"}
                </h3>

                <p className="mb-2 flex items-center gap-2 text-sm text-gray-600">
                  <FaLocationDot className="text-[#a9572d]" />
                  {property.location || "Location not available"}
                </p>

                {property.type && (
                  <p className="mb-3 text-sm text-gray-500">
                    Property Type: {property.type}
                  </p>
                )}

                <p className="mb-4 text-xl font-bold text-[#a9572d]">
                  {property.price != null
                    ? `₹ ${Number(property.price).toLocaleString("en-IN")}`
                    : "Price on request"}
                </p>

                <button
                  onClick={() => navigate(`/property/${property.id}`)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#352a20] px-4 py-3 font-semibold text-white transition hover:bg-[#a9572d]"
                >
                  View Property <FaArrowRight />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavedProperties;
