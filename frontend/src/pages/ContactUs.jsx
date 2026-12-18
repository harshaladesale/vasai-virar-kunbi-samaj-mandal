import { useState } from "react";
import { MapPin, Phone, Mail, UserRound, Clock } from "lucide-react";
import { submitEnquiry } from "../services/enquiryService";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await submitEnquiry(formData);

      setSuccess(response.message || "Enquiry submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-primary-light py-14 text-center">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            Contact Us
          </h1>
          <p className="mt-3 text-body">
            Get in touch with Vasai Virar Kunbi Samaj Mandal
          </p>
        </div>
      </section>

      <section className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Details */}
          <div className="bg-white rounded-xl shadow-sm p-7">
            <h2 className="text-2xl font-bold text-heading mb-6">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-primary shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-heading">Office Address</h3>
                  <p className="text-body mt-2 leading-7">
                    वसई विरार कुणबी समाज मंडळ कार्यालय, ए/१, महासागर, पंचामृत
                    हॉटेल मागे, पोलीस स्टेशन जवळ, रेल्वे स्टेशन समोर, बाजार
                    वार्ड, विरार पूर्व, महाराष्ट्र - ४०१३०५
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <UserRound className="text-primary shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-heading">Contact Person</h3>
                  <p className="text-body mt-2">Kiran Patil</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="text-primary shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-heading">Phone Number</h3>
                  <p className="text-body mt-2">
                    <a href="tel:9324596667" className="hover:text-primary">
                      9324596667
                    </a>
                  </p>
                  <p className="text-body mt-1">
                    <a href="tel:9975006003" className="hover:text-primary">
                      9975006003
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-primary shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-heading">Email Address</h3>
                  <a
                    href="mailto:vvkunbiss@gmail.com"
                    className="text-body mt-2 inline-block hover:text-primary"
                  >
                    vvkunbiss@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-primary shrink-0" size={24} />
                <div className="w-full">
                  <h3 className="font-semibold text-heading mb-3">
                    Find Us on Map
                  </h3>

                  <div className="w-full overflow-hidden rounded-lg">
                    <iframe
                      title="Vasai Virar Kunbi Samaj Mandal Location"
                      src="https://www.google.com/maps?q=Vasai+Virar+Kunbi+Samaj+Mandal,+Virar+East,+Maharashtra&output=embed"
                      width="100%"
                      height="250"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Vasai+Virar+Kunbi+Samaj+Mandal+Virar+East"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm font-medium mt-3 inline-block"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="bg-white rounded-xl shadow-sm p-7">
            <h2 className="text-2xl font-bold text-heading mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-heading mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-2">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10 digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-2">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary resize-none"
                />
              </div>

              {success && (
                <p className="text-green-700 bg-green-50 p-3 rounded-lg">
                  {success}
                </p>
              )}

              {error && (
                <p className="text-red-700 bg-red-50 p-3 rounded-lg">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;
