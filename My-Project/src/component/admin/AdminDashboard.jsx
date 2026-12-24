
import React, { useEffect, useMemo, useState } from "react";

import {
  FaEnvelope,
  FaEye,
  FaTrashCan,
  FaRotate,
  FaXmark,
  FaPhone,
  FaUser,
  FaHouse,
  FaCalendar,
} from "react-icons/fa6";

const API_URL = "http://localhost:8082/api/contacts";

function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [userFilter, setUserFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const [updatingId, setUpdatingId] = useState(null);

  const token = localStorage.getItem("token");

  // FETCH ALL ENQUIRIES
  const fetchEnquiries = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch enquiries");
      }

      const data = await response.json();
      setEnquiries(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Unable to load enquiries. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // SEARCH AND FILTER
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (item.name || "").toLowerCase().includes(search) ||
        (item.email || "").toLowerCase().includes(search) ||
        (item.phone || "").toLowerCase().includes(search);

      const isRegistered = item.registeredUser === true;

      const matchesUser =
        userFilter === "All" ||
        (userFilter === "Registered User" && isRegistered) ||
        (userFilter === "Visitor" && !isRegistered);

      const enquiryDate = item.createdAt
        ? new Date(item.createdAt).toLocaleDateString("en-CA")
        : "";

      const matchesDate =
        dateFilter === "" || enquiryDate === dateFilter;

      return matchesSearch && matchesUser && matchesDate;
    });
  }, [enquiries, searchTerm, userFilter, dateFilter]);

  // UPDATE STATUS
  const updateEnquiryStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      const response = await fetch(
        `${API_URL}/${id}/status?status=${encodeURIComponent(status)}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Status update failed");
      }

      const updatedEnquiry = await response.json();

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === id ? updatedEnquiry : item
        )
      );

      setSelectedEnquiry((previous) =>
        previous && previous.id === id ? updatedEnquiry : previous
      );
    } catch (error) {
      console.error("Status error:", error);
      alert("Unable to update enquiry status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // DELETE ENQUIRY
  const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setEnquiries((previous) =>
        previous.filter((item) => item.id !== id)
      );

      setSelectedEnquiry(null);

      alert("Enquiry deleted successfully.");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete enquiry.");
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f7f5f0] p-4 md:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#352a20] md:text-3xl">
            Enquiry Management
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Manage and track all property enquiries
          </p>
        </div>

        <button
          onClick={fetchEnquiries}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-[#352a20] px-5 py-3 text-sm font-semibold text-white hover:bg-[#594333] disabled:opacity-60"
        >
          <FaRotate />
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Enquiries</p>
          <h2 className="mt-2 text-3xl font-bold text-[#352a20]">
            {enquiries.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending Enquiries</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-600">
            {enquiries.filter(
              (item) => !item.status || item.status === "Pending"
            ).length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Contacted Enquiries</p>
          <h2 className="mt-2 text-3xl font-bold text-green-700">
            {enquiries.filter(
              (item) => item.status === "Contacted"
            ).length}
          </h2>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

        <h2 className="mb-5 text-lg font-bold text-[#352a20]">
          Search and Filter Enquiries
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* SEARCH */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Search Name / Email / Phone
            </label>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter name, email or phone"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
            />
          </div>

          {/* USER FILTER */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Enquiry Type
            </label>

            <select
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
            >
              <option value="All">All Enquiries</option>
              <option value="Visitor">Visitor</option>
              <option value="Registered User">Registered User</option>
            </select>
          </div>

          {/* DATE FILTER */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Filter by Date
            </label>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
            />
          </div>

        </div>

        <button
          onClick={() => {
            setSearchTerm("");
            setUserFilter("All");
            setDateFilter("");
          }}
          className="mt-4 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          Clear Filters
        </button>

      </div>

      {/* ENQUIRY TABLE */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <h2 className="text-lg font-bold text-[#352a20]">
            All Enquiries
          </h2>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            {filteredEnquiries.length} Results
          </span>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Loading enquiries...
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="p-10 text-center">
            <FaEnvelope className="mx-auto mb-3 text-4xl text-gray-300" />

            <h3 className="text-xl font-bold text-gray-700">
              No Matching Enquiries
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              No enquiries found for the selected filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[950px] text-left">

              <thead className="bg-[#f5f1eb] text-sm text-[#352a20]">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b text-sm hover:bg-gray-50"
                  >

                    <td className="p-4 font-semibold text-gray-800">
                      {item.name || "N/A"}
                    </td>

                    <td className="p-4 text-gray-600">
                      {item.email || "N/A"}
                    </td>

                    <td className="p-4 text-gray-600">
                      {item.phone || "N/A"}
                    </td>

                    <td className="p-4">
                      {item.registeredUser === true ? (
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                          Registered User
                        </span>
                      ) : (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                          Visitor
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-gray-600">
                      {formatDate(item.createdAt)}
                    </td>

                    <td className="p-4">
                      <select
                        value={item.status || "Pending"}
                        disabled={updatingId === item.id}
                        onChange={(e) =>
                          updateEnquiryStatus(item.id, e.target.value)
                        }
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold outline-none ${
                          item.status === "Contacted"
                            ? "border-green-200 bg-green-50 text-green-700"
                            : "border-orange-200 bg-orange-50 text-orange-700"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Contacted">Contacted</option>
                      </select>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => setSelectedEnquiry(item)}
                          title="View Enquiry"
                          className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                        >
                          <FaEye />
                        </button>

                        <button
                          onClick={() => deleteEnquiry(item.id)}
                          title="Delete Enquiry"
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        >
                          <FaTrashCan />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* VIEW ENQUIRY MODAL */}
      {selectedEnquiry && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}
            <div className="sticky top-0 flex items-center justify-between bg-[#352a20] p-5 text-white">

              <h2 className="text-xl font-bold">
                Enquiry Details
              </h2>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-lg p-2 hover:bg-white/20"
              >
                <FaXmark className="text-xl" />
              </button>

            </div>

            {/* MODAL CONTENT */}
            <div className="space-y-5 p-6">

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                    <FaUser className="mr-2 inline" />
                    Name
                  </p>
                  <p className="font-semibold text-gray-800">
                    {selectedEnquiry.name || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                    <FaEnvelope className="mr-2 inline" />
                    Email
                  </p>
                  <p className="break-all font-semibold text-gray-800">
                    {selectedEnquiry.email || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                    <FaPhone className="mr-2 inline" />
                    Phone
                  </p>
                  <p className="font-semibold text-gray-800">
                    {selectedEnquiry.phone || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                    <FaHouse className="mr-2 inline" />
                    Property
                  </p>
                  <p className="font-semibold text-gray-800">
                    {selectedEnquiry.propertyName || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                    <FaCalendar className="mr-2 inline" />
                    Date
                  </p>
                  <p className="font-semibold text-gray-800">
                    {formatDate(selectedEnquiry.createdAt)}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                    Enquiry Type
                  </p>
                  <p className="font-semibold text-gray-800">
                    {selectedEnquiry.registeredUser === true
                      ? "Registered User"
                      : "Visitor"}
                  </p>
                </div>

              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
                  Subject
                </p>
                <p className="rounded-lg bg-gray-50 p-3 text-gray-800">
                  {selectedEnquiry.subject || "N/A"}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
                  Message
                </p>
                <p className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-gray-700">
                  {selectedEnquiry.message || "No message"}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Update Enquiry Status
                </label>

                <select
                  value={selectedEnquiry.status || "Pending"}
                  disabled={updatingId === selectedEnquiry.id}
                  onChange={(e) =>
                    updateEnquiryStatus(
                      selectedEnquiry.id,
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a9572d]"
                >
                  <option value="Pending">Pending</option>
                  <option value="Contacted">Contacted</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="w-full rounded-lg bg-[#352a20] py-3 font-semibold text-white hover:bg-[#594333]"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminDashboard;
