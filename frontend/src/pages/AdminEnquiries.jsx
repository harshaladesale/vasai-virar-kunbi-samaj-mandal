
import { useEffect, useState } from "react";
import {
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../services/enquiryService";

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllEnquiries();
      setEnquiries(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load enquiries."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateEnquiryStatus(id, status);

      setEnquiries((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, status } : item
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to update status."
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    try {
      await deleteEnquiry(id);

      setEnquiries((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete enquiry."
      );
    }
  };

  const statusStyle = {
    new: "bg-blue-100 text-blue-700",
    contacted: "bg-yellow-100 text-yellow-700",
    closed: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-heading">
              Enquiries Management
            </h1>
            <p className="mt-1 text-sm text-body">
              View and manage website enquiries.
            </p>
          </div>

          <button
            onClick={fetchEnquiries}
            className="rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark"
          >
            Refresh
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-body">Total Enquiries</p>
            <h2 className="mt-2 text-2xl font-bold text-heading">
              {enquiries.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-body">New Enquiries</p>
            <h2 className="mt-2 text-2xl font-bold text-primary">
              {enquiries.filter((item) => item.status === "new").length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-body">Closed Enquiries</p>
            <h2 className="mt-2 text-2xl font-bold text-teal">
              {enquiries.filter((item) => item.status === "closed").length}
            </h2>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          {loading ? (
            <p className="p-8 text-center text-body">
              Loading enquiries...
            </p>
          ) : enquiries.length === 0 ? (
            <p className="p-8 text-center text-body">
              No enquiries found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-gray-100 text-gray-600">
                  <tr>
                    <th className="p-4">Visitor Details</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Message</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {enquiries.map((item) => (
                    <tr key={item._id}>
                      <td className="p-4">
                        <p className="font-semibold text-heading">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-body">
                          {item.email || "No email"}
                        </p>
                      </td>

                      <td className="p-4 text-gray-700">
                        {item.phone}
                      </td>

                      <td className="max-w-xs whitespace-normal p-4 text-gray-600">
                        {item.message}
                      </td>

                      <td className="whitespace-nowrap p-4 text-gray-600">
                        {new Date(item.createdAt).toLocaleDateString("en-IN")}
                      </td>

                      <td className="p-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(item._id, e.target.value)
                          }
                          className={`rounded-lg border-0 px-3 py-2 text-xs font-semibold ${
                            statusStyle[item.status] || "bg-gray-100"
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminEnquiries;
