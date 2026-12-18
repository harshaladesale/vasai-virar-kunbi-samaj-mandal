
import { useEffect, useState } from "react";
import {
  FileText,
  ExternalLink,
  Download,
  Megaphone,
} from "lucide-react";

import { getAdvertisements } from "../services/advertisementService";

function Advertisements() {
  const [advertisements, setAdvertisements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdvertisements = async () => {
      try {
        const response = await getAdvertisements();
        setAdvertisements(response.advertisements || []);
      } catch (err) {
        setError("जाहिराती लोड करता आल्या नाहीत.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdvertisements();
  }, []);

  const getFileUrl = (fileUrl) => {
    if (fileUrl?.startsWith("http")) return fileUrl;

    const backendUrl = import.meta.env.VITE_API_BASE_URL
      ? import.meta.env.VITE_API_BASE_URL.replace("/api", "")
      : "http://localhost:5000";

    return `${backendUrl}${fileUrl}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-primary-light py-14 text-center">
        <div className="container">
          <Megaphone size={42} className="mx-auto mb-4 text-primary" />

          <h1 className="text-3xl font-bold text-heading md:text-4xl">
            जाहिराती
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-body">
            वसई विरार कुणबी समाज मंडळाच्या विविध सूचना,
            जाहिराती आणि महत्त्वाच्या माहिती.
          </p>
        </div>
      </section>

      <section className="container py-14">
        {loading ? (
          <p className="py-16 text-center text-body">
            जाहिराती लोड होत आहेत...
          </p>
        ) : error ? (
          <p className="py-16 text-center text-red-600">{error}</p>
        ) : advertisements.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
            <Megaphone size={48} className="mx-auto mb-4 text-primary" />

            <h2 className="text-xl font-bold text-heading">
              सध्या कोणतीही जाहिरात उपलब्ध नाही.
            </h2>

            <p className="mt-2 text-body">
              नवीन जाहिराती लवकरच येथे प्रदर्शित केल्या जातील.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advertisements.map((ad) => (
              <div
                key={ad._id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="p-5">
                  <h2 className="mb-4 text-lg font-bold text-heading">
                    {ad.title}
                  </h2>

                  {ad.type === "image" && (
                    <a
                      href={getFileUrl(ad.fileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={getFileUrl(ad.fileUrl)}
                        alt={ad.title}
                        className="h-56 w-full rounded-lg bg-gray-50 object-contain"
                      />
                    </a>
                  )}

                  {ad.type === "pdf" && (
                    <div className="rounded-lg bg-primary-light p-6 text-center">
                      <FileText size={48} className="mx-auto text-primary" />

                      <p className="mt-3 font-semibold text-heading">
                        PDF जाहिरात
                      </p>

                      <a
                        href={getFileUrl(ad.fileUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark"
                      >
                        PDF पहा
                        <ExternalLink size={16} />
                      </a>

                      <a
                        href={getFileUrl(ad.fileUrl)}
                        download
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                      >
                        Download
                        <Download size={16} />
                      </a>
                    </div>
                  )}

                  {ad.type === "link" && (
                    <div className="rounded-lg bg-primary-light p-6 text-center">
                      <ExternalLink size={48} className="mx-auto text-primary" />

                      <p className="mt-3 font-semibold text-heading">
                        अधिक माहितीसाठी लिंक
                      </p>

                      <a
                        href={ad.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-dark"
                      >
                        Visit Link
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  )}

                  {ad.description && (
                    <p className="mt-4 text-sm leading-6 text-body">
                      {ad.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Advertisements;
