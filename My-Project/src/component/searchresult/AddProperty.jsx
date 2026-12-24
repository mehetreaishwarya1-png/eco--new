
import React, { useEffect, useRef, useState } from "react";

const API_BASE_URL = "http://localhost:8082";
const API_URL = `${API_BASE_URL}/api/properties`;

function AddProperty({ onCancel }) {
  const [property, setProperty] = useState({
    title: "",
    location: "",
    type: "",
    price: "",
    description: "",
    imagePaths: [],
  });

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [previewUrls, setPreviewUrls] = useState([]);

  const imageInputRef = useRef(null);

  const getToken = () => localStorage.getItem("token");

  // Get Image URL
  const getImageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }

    return `${API_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  // Revoke only temporary browser preview URLs
  const revokeBlobUrls = (urls) => {
    urls.forEach((url) => {
      if (url && url.startsWith("blob:")) {
        URL.revokeObjectURL(url);
      }
    });
  };

  // API Response Handler
  const readResponse = async (response) => {
    const responseText = await response.text();

    let result = {};

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      result = { message: responseText };
    }

    if (!response.ok) {
      throw new Error(
        result.message ||
          result.error ||
          `Request failed with status ${response.status}`
      );
    }

    return result;
  };

  // Fetch Properties
  const fetchProperties = async () => {
    try {
      setListLoading(true);

      const response = await fetch(API_URL);
      const data = await readResponse(response);

      setProperties(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load properties. Please check backend.");
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();

    return () => {
      revokeBlobUrls(previewUrls);
    };
    // Initial fetch and cleanup
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProperty((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Multiple Image Upload
  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files || []);

    if (files.length === 0) return;

    setError("");
    setSuccess("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (files.length > 10) {
      setError("Maximum 10 images are allowed.");
      e.target.value = "";
      return;
    }

    for (const file of files) {
      if (!allowedTypes.includes(file.type)) {
        setError("Only JPG, PNG and WEBP images are allowed.");
        e.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Each image size should be less than 5 MB.");
        e.target.value = "";
        return;
      }
    }

    const token = getToken();

    if (!token) {
      setError("Please login as Admin first.");
      e.target.value = "";
      return;
    }

    const oldPreviewUrls = previewUrls;
    const newPreviewUrls = files.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewUrls(newPreviewUrls);
    setUploadingImage(true);

    try {
      const formData = new FormData();

      files.forEach((file) => {
        formData.append("files", file);
      });

      const response = await fetch(`${API_URL}/upload-images`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const result = await readResponse(response);

      if (
        !Array.isArray(result.imagePaths) ||
        result.imagePaths.length !== files.length
      ) {
        throw new Error("Backend did not return all image paths.");
      }

      setProperty((prev) => ({
        ...prev,
        imagePaths: result.imagePaths,
      }));

      revokeBlobUrls(oldPreviewUrls);

      setSuccess("All images uploaded successfully!");
    } catch (err) {
      console.error("Image upload error:", err);

      setError(err.message || "Image upload failed.");

      revokeBlobUrls(newPreviewUrls);

      // Restore previous previews if upload fails
      setPreviewUrls(oldPreviewUrls);
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  // Reset Form
  const resetForm = () => {
    revokeBlobUrls(previewUrls);

    setProperty({
      title: "",
      location: "",
      type: "",
      price: "",
      description: "",
      imagePaths: [],
    });

    setEditingId(null);
    setPreviewUrls([]);
    setError("");
    setSuccess("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  // Add / Update Property
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = getToken();

    if (!token) {
      setError("Please login as Admin first.");
      return;
    }

    if (uploadingImage) {
      setError("Please wait until image upload completes.");
      return;
    }

    if (!property.imagePaths || property.imagePaths.length === 0) {
      setError("Please select and upload property images.");
      return;
    }

    if (
      !property.title.trim() ||
      !property.location.trim() ||
      !property.type.trim() ||
      !property.price ||
      !property.description.trim()
    ) {
      setError("Please fill all fields.");
      return;
    }

    const price = Number(property.price);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid property price.");
      return;
    }

    const propertyData = {
      title: property.title.trim(),
      location: property.location.trim(),
      type: property.type,
      price: price,
      description: property.description.trim(),
      imagePaths: property.imagePaths,
    };

    try {
      setLoading(true);

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(propertyData),
      });

      await readResponse(response);

      setSuccess(
        editingId
          ? "Property updated successfully!"
          : "Property added successfully!"
      );

      resetForm();
      await fetchProperties();
    } catch (err) {
      console.error("Property save error:", err);
      setError(err.message || "Unable to save property.");
    } finally {
      setLoading(false);
    }
  };

  // Edit Property
  const handleEdit = (item) => {
    revokeBlobUrls(previewUrls);

    // Supports new imagePaths and old imagePath records
    const paths = Array.isArray(item.imagePaths)
      ? item.imagePaths
      : item.imagePath
        ? [item.imagePath]
        : [];

    setProperty({
      title: item.title || "",
      location: item.location || "",
      type: item.type || "",
      price: item.price ?? "",
      description: item.description || "",
      imagePaths: paths,
    });

    setEditingId(item.id);

    setPreviewUrls(
      paths.map((path) => getImageUrl(path))
    );

    setError("");
    setSuccess("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete Property
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmed) return;

    const token = getToken();

    if (!token) {
      setError("Please login as Admin first.");
      return;
    }

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await readResponse(response);

      setSuccess("Property deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchProperties();
    } catch (err) {
      console.error("Delete error:", err);
      setError(err.message || "Unable to delete property.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ef] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 font-semibold uppercase tracking-[3px] text-[#a9572d]">
              Eco-Friendly Home
            </p>

            <h1 className="text-3xl font-bold text-[#352a20] sm:text-4xl">
              {editingId ? "Update Property" : "Add New Property"}
            </h1>

            <p className="mt-2 text-gray-600">
              Manage your eco-friendly properties.
            </p>
          </div>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-[#352a20] px-5 py-2.5 font-semibold text-[#352a20] transition hover:bg-[#352a20] hover:text-white"
            >
              Back
            </button>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            {success}
          </div>
        )}

        {/* Property Form */}
        <div className="rounded-2xl bg-white p-5 shadow-md sm:p-8">
          <h2 className="mb-6 text-xl font-bold text-[#352a20]">
            Property Information
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Property Title */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Property Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={property.title}
                  onChange={handleChange}
                  placeholder="Enter property title"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Location *
                </label>

                <input
                  type="text"
                  name="location"
                  value={property.location}
                  onChange={handleChange}
                  placeholder="Example: Wakad, Pune"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
                  required
                />
              </div>

              {/* Property Type */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Property Type *
                </label>

                <select
                  name="type"
                  value={property.type}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#a9572d]"
                  required
                >
                  <option value="">Select Property Type</option>
                  <option value="Eco Friendly Villa">Eco Friendly Villa</option>
                  <option value="Eco Friendly House">Eco Friendly House</option>
                  <option value="Eco Friendly Apartment">Eco Friendly Apartment</option>
                  <option value="Eco Friendly Farmhouse">Eco Friendly Farmhouse</option>
                  <option value="Eco Friendly Plot">Eco Friendly Plot</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Price (₹) *
                </label>

                <input
                  type="number"
                  name="price"
                  value={property.price}
                  onChange={handleChange}
                  placeholder="Enter property price"
                  min="1"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
                  required
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-gray-700">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={property.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter property description..."
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
                  required
                />
              </div>

              {/* Multiple Image Upload */}
              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-gray-700">
                  Property Images *
                </label>

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleImageChange}
                  className="w-full rounded-lg border border-gray-300 bg-white p-3"
                />

                <p className="mt-2 text-sm text-gray-500">
                  Select multiple JPG, PNG or WEBP images.
                  Maximum 10 images, each up to 5 MB.
                </p>

                {previewUrls.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-3 font-semibold text-gray-700">
                      Image Preview ({previewUrls.length})
                    </p>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                      {previewUrls.map((url, index) => (
                        <div key={`${url}-${index}`}>
                          <img
                            src={url}
                            alt={`Property ${index + 1}`}
                            className="h-36 w-full rounded-xl border object-cover"
                          />

                          <p className="mt-1 text-center text-xs text-gray-500">
                            Image {index + 1}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {uploadingImage && (
                  <p className="mt-3 font-medium text-[#a9572d]">
                    Uploading images... Please wait.
                  </p>
                )}
              </div>
            </div>

            {/* Form Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={loading || uploadingImage}
                className="rounded-lg bg-[#a9572d] px-7 py-3 font-semibold text-white transition hover:bg-[#874321] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Saving..."
                  : editingId
                    ? "Update Property"
                    : "Add Property"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-7 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>

        {/* Manage Properties */}
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-[#352a20]">
            Manage Properties
          </h2>

          {listLoading ? (
            <p className="py-8 text-center text-gray-600">
              Loading properties...
            </p>
          ) : properties.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center text-gray-600 shadow">
              No properties available.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map((item) => {
                const itemImages = Array.isArray(item.imagePaths)
                  ? item.imagePaths
                  : item.imagePath
                    ? [item.imagePath]
                    : [];

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    {/* Property Images */}
                    {itemImages.length > 0 ? (
                      <div className="grid grid-cols-2 gap-1">
                        {itemImages.map((path, index) => (
                          <img
                            key={`${item.id}-${index}`}
                            src={getImageUrl(path)}
                            alt={`${item.title || "Property"} ${index + 1}`}
                            className="h-36 w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex h-52 items-center justify-center bg-gray-100 text-gray-500">
                        No Image Available
                      </div>
                    )}

                    <div className="p-5">
                      <h3 className="text-xl font-bold text-[#352a20]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm text-gray-600">
                        {item.location}
                      </p>

                      <p className="mt-2 text-sm text-gray-600">
                        {item.type}
                      </p>

                      <p className="mt-3 font-bold text-[#a9572d]">
                        ₹ {Number(item.price || 0).toLocaleString("en-IN")}
                      </p>

                      <p className="mt-3 line-clamp-3 text-sm text-gray-600">
                        {item.description}
                      </p>

                      <p className="mt-2 text-xs text-gray-500">
                        {itemImages.length} image(s)
                      </p>

                      <div className="mt-5 flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          className="flex-1 rounded-lg bg-[#352a20] px-4 py-2.5 font-semibold text-white hover:bg-[#514031]"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          disabled={deletingId === item.id}
                          className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                        >
                          {deletingId === item.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddProperty;
