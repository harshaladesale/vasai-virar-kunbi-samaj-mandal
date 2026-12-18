
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import OrganizationProfile from "./pages/OrganizationProfile";
import FounderMembers from "./pages/FounderMembers";
import DocumentGallery from "./pages/DocumentGallery";
import Activities from "./pages/Activities";
import FuturePlans from "./pages/FuturePlans";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Advertisements from "./pages/Advertisements";
import ContactUs from "./pages/ContactUs";

import AdminLogin from "./pages/AdminLogin";
import AdminAdvertisements from "./pages/AdminAdvertisements";
import AdminEnquiries from "./pages/AdminEnquiries";


function PagePlaceholder() {
  return (
    <div className="container py-20 text-center">
      <h2 className="text-2xl font-bold text-primary">
        Page Coming Soon
      </h2>
      <p className="mt-3 text-body">
        This page is under development.
      </p>
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/organization-profile" element={<OrganizationProfile />} />
        <Route path="/founder-members" element={<FounderMembers />} />
        <Route path="/document-gallery" element={<DocumentGallery />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/future-plans" element={<FuturePlans />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/advertisements" element={<Advertisements />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/advertisements" element={<AdminAdvertisements />} />
        <Route path="/admin/enquiries" element={<AdminEnquiries />} />

        <Route path="/contact" element={<ContactUs />} />

        <Route path="*" element={<PagePlaceholder />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
