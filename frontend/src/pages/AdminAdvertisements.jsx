import { useEffect, useState } from "react";
import {
  Megaphone,
  Image as ImageIcon,
  FileText,
  ExternalLink,
  Trash2,
  Plus,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import {
  getAdvertisements,
  addAdvertisement,
  deleteAdvertisement,
} from "../services/advertisementService";

function AdminAdvertisements() {
  const navigate = useNavigate();

  const [advertisements, setAdvertisements] = useState([]);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("image");
  const [file, setFile] = useState(null);
  const [externalUrl, setExternalUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("adminToken");

  const fetchAdvertisements = async () => {
    try {
      const response = await getAdvertisements();
      setAdvertisements(response.advertisements || []);
    } catch (err) {
      setError("जाहिराती लोड करता आल्या नाहीत.");
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchAdvertisements();
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setFile(selectedFile || null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (type !== "link" && !file) {
      setError("कृपया Image किंवा PDF निवडा.");
      return;
    }

    if (type === "link" && !externalUrl.trim()) {
      setError("कृपया External Link टाका.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("type", type);

      if (file && type !== "link") {
        formData.append("file", file);
      }

      if (type === "link") {
        formData.append("externalUrl", externalUrl);
      }

      await addAdvertisement(formData);

      setMessage("जाहिरात यशस्वीरित्या जोडली!");
      setTitle("");
      setType("image");
      setFile(null);
      setExternalUrl("");

      document.getElementById("advertisement-file").value = "";

      await fetchAdvertisements();
    } catch (err) {
      setError(err.response?.data?.message || "जाहिरात जोडता आली नाही.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "तुम्हाला ही जाहिरात delete करायची आहे का?",
    );

    if (!confirmed) return;

    try {
      await deleteAdvertisement(id);
      setMessage("जाहिरात delete झाली.");
      await fetchAdvertisements();
    } catch (err) {
      setError("जाहिरात delete करता आली नाही.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const getFileUrl = (fileUrl) => {
    if (fileUrl?.startsWith("http")) return fileUrl;

    const backendUrl = import.meta.env.VITE_API_BASE_URL
      ? import.meta.env.VITE_API_BASE_URL.replace("/api", "")
      : "http://localhost:5000";

    return `${backendUrl}${fileUrl}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="container">
        {/* Dashboard Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-heading md:text-3xl">
              Advertisement Dashboard
            </h1>
            <p className="mt-2 text-body">वसई विरार कुणबी समाज मंडळ</p>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Admin Navigation */}
        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            to="/admin/advertisements"
            className="rounded-lg bg-primary px-5 py-3 font-semibold text-white"
          >
            <Megaphone className="mr-2 inline" size={18} />
            Advertisements
          </Link>

          <Link
            to="/admin/enquiries"
            className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-heading hover:bg-slate-100"
          >
            Enquiries
          </Link>
        </div>

        {/* Add Advertisement Form */}
        <div className="mb-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-primary-light p-3 text-primary">
              <Plus size={22} />
            </div>

            <h2 className="text-xl font-bold text-heading">
              नवीन जाहिरात जोडा
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block font-medium text-heading">
                Advertisement Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="जाहिरातीचे नाव टाका"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-heading">
                Advertisement Type
              </label>

              <select
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  setFile(null);
                  setExternalUrl("");
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-primary"
              >
                <option value="image">Image</option>
                <option value="pdf">PDF</option>
                <option value="link">External Link</option>
              </select>
            </div>

            {type !== "link" && (
              <div>
                <label className="mb-2 block font-medium text-heading">
                  {type === "image" ? "Upload Image" : "Upload PDF"}
                </label>

                <input
                  id="advertisement-file"
                  type="file"
                  accept={
                    type === "image"
                      ? "image/jpeg,image/png,image/webp"
                      : "application/pdf"
                  }
                  onChange={handleFileChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Maximum file size: 10 MB
                </p>
              </div>
            )}

            {type === "link" && (
              <div>
                <label className="mb-2 block font-medium text-heading">
                  External Website URL
                </label>

                <input
                  type="url"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://example.com"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-primary"
                />
              </div>
            )}

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
            >
              <Plus size={18} />
              {loading ? "Uploading..." : "Add Advertisement"}
            </button>
          </form>
        </div>

        {/* Advertisement List */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-heading">
            <Megaphone className="text-primary" />
            सर्व जाहिराती ({advertisements.length})
          </h2>

          {advertisements.length === 0 ? (
            <p className="py-10 text-center text-body">
              अजून कोणतीही जाहिरात जोडलेली नाही.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {advertisements.map((ad) => (
                <div
                  key={ad._id}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >
                  <div className="flex h-48 items-center justify-center bg-slate-50 p-4">
                    {ad.type === "image" && (
                      <img
                        src={getFileUrl(ad.fileUrl)}
                        alt={ad.title}
                        className="h-full w-full object-contain"
                      />
                    )}

                    {ad.type === "pdf" && (
                      <FileText size={55} className="text-primary" />
                    )}

                    {ad.type === "link" && (
                      <ExternalLink size={55} className="text-primary" />
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-heading">{ad.title}</h3>

                    <p className="mt-1 text-sm capitalize text-body">
                      {ad.type}
                    </p>

                    <button
                      onClick={() => handleDelete(ad._id)}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminAdvertisements;
