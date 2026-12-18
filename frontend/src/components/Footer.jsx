
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "../assets/logo.webp";

function Footer() {
  return (
    <footer className="bg-[#102D50] text-white">

      <div className="container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Organization Details */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src={logo}
                alt="वसई विरार कुणबी समाज मंडळ"
                className="w-16 h-16 object-contain bg-white rounded-lg p-1"
              />
              <h3 className="text-lg font-bold text-white leading-7">
                वसई विरार<br />कुणबी समाज मंडळ
              </h3>
            </div>

            <p className="text-gray-300 text-sm leading-7">
              समाजाची एकता, प्रगती आणि सर्वांगीण विकासासाठी
              एकत्रितपणे कार्य करणारे आपले समाज मंडळ.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li><Link to="/" className="hover:text-teal-300">Home</Link></li>
              <li><Link to="/organization-profile" className="hover:text-teal-300">About Us</Link></li>
              <li><Link to="/activities" className="hover:text-teal-300">Our Activities</Link></li>
              <li><Link to="/future-plans" className="hover:text-teal-300">Future Plans</Link></li>
              <li><Link to="/events" className="hover:text-teal-300">Events</Link></li>
              <li><Link to="/gallery" className="hover:text-teal-300">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Important Links
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li><Link to="/document-gallery" className="hover:text-teal-300">Document Gallery</Link></li>
              <li><Link to="/founder-members" className="hover:text-teal-300">Founder Members</Link></li>
              <li><Link to="/advertisements" className="hover:text-teal-300">Advertisements</Link></li>
              <li><Link to="/join-us" className="hover:text-teal-300">Join Us</Link></li>
              <li><Link to="/donate-us" className="hover:text-teal-300">Donate Us</Link></li>
              <li><Link to="/contact-us" className="hover:text-teal-300">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Contact Details
            </h3>

            <div className="space-y-5 text-gray-300 text-sm">

              <div className="flex gap-3">
                <MapPin size={20} className="text-teal-300 shrink-0 mt-1" />
                <p className="leading-7">
                  ए/१, महासागर, पंचामृत हॉटेल मागे,
                  पोलीस स्टेशन जवळ, रेल्वे स्टेशन समोर,
                  बाजार वार्ड, विरार पूर्व – ४०१३०५.
                </p>
              </div>

              <div className="flex gap-3">
                <Phone size={19} className="text-teal-300 shrink-0" />
                <div>
                  <a href="tel:9324596667" className="block hover:text-teal-300">
                    9324596667
                  </a>
                  <a href="tel:9975006003" className="block hover:text-teal-300 mt-2">
                    9975006003
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={19} className="text-teal-300 shrink-0" />
                <a
                  href="mailto:vvkunbiss@gmail.com"
                  className="hover:text-teal-300 break-all"
                >
                  vvkunbiss@gmail.com
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15">
        <div className="container py-5 text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} वसई विरार कुणबी समाज मंडळ.
            All Rights Reserved.
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
