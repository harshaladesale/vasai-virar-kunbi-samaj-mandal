import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Heart, Home } from "lucide-react";
import logo from "../assets/logo.webp";

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activitiesOpen, setActivitiesOpen] = useState(false);

  const closeMenu = () => {
    setMobileMenu(false);
    setAboutOpen(false);
    setActivitiesOpen(false);
  };

  const navLink =
    "flex items-center gap-1 whitespace-nowrap px-3 py-1 text-[15px] font-semibold text-slate-700 transition-all duration-200 hover:text-primary";
  const dropdownLink =
    "block px-5 py-3 text-sm text-slate-600 transition-all duration-200 hover:bg-primary-light hover:pl-7 hover:text-primary";

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-teal to-primary-dark" />

      {/* Main Header */}
      <div className="w-full px-3 sm:px-5 lg:px-7">
        <div className="flex items-center justify-between gap-3 py-3">
          {/* Logo and Organization Name */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex min-w-0 items-center gap-3"
          >
            <div className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full border-2 border-primary/10 bg-primary-light p-1 transition-transform duration-300 group-hover:scale-105">
              <img
                src={logo}
                alt="Organization Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <h2 className="whitespace-nowrap text-sm font-extrabold leading-tight text-primary sm:text-base lg:text-lg">
                वसई विरार
              </h2>

              <p className="mt-1 text-[8px] font-medium tracking-wide text-slate-500 sm:text-xs">
                कुणबी समाज मंडळ
              </p>

              <div className="mt-1 h-0.5 w-12 rounded-full bg-teal" />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg bg-primary-light p-2.5 text-primary transition hover:bg-primary hover:text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={25} /> : <Menu size={25} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center lg:flex">
            <Link to="/" className={navLink}>
              <Home size={15} />
              Home
            </Link>

            {/* About Dropdown */}
            <div className="group relative">
              <button className={navLink}>
                About Us
                <ChevronDown
                  size={14}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-60 translate-y-2 rounded-xl border border-slate-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <Link to="/document-gallery" className={dropdownLink}>
                  Document Gallery
                </Link>
                <Link to="/founder-members" className={dropdownLink}>
                  Founder Members
                </Link>
                <Link to="/organization-profile" className={dropdownLink}>
                  Organization Profile
                </Link>
              </div>
            </div>

            {/* Activities Dropdown */}
            <div className="group relative">
              <button className={navLink}>
                Our Activities
                <ChevronDown
                  size={14}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-xl border border-slate-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <Link to="/activities" className={dropdownLink}>
                  Activities
                </Link>
                <Link to="/future-plans" className={dropdownLink}>
                  Future Plans
                </Link>
              </div>
            </div>

            <Link to="/events" className={navLink}>
              Events
            </Link>

            <Link to="/gallery" className={navLink}>
              Gallery
            </Link>

            <Link to="/advertisements" className={navLink}>
              Advertisements
            </Link>

            <a
              href="https://forms.gle/9WZqvek69ZHVmghr8"
              target="_blank"
              rel="noopener noreferrer"
              className={navLink}
            >
              Members Registration
            </a>

            <Link
              to="/contact"
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
            >
              <Phone size={15} />
              Contact Us
            </Link>

            {/* Kunbi Jodidar */}
            <a
              href="https://kunbivivahbandhan.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-teal bg-teal-light px-3 py-2.5 text-xs font-bold text-teal-dark transition-all duration-200 hover:bg-teal hover:text-white"
            >
              <Heart size={15} />
              कुणबी जोडीदार
            </a>
          </nav>
        </div>
      </div>

      {/* Tablet Navigation */}
      <div className="hidden border-t border-slate-100 bg-slate-50 px-4 py-1 md:flex md:justify-center lg:hidden">
        <nav className="flex flex-wrap items-center justify-center gap-1">
          <Link to="/" className={navLink}>
            Home
          </Link>
          <Link to="/organization-profile" className={navLink}>
            About Us
          </Link>
          <Link to="/activities" className={navLink}>
            Activities
          </Link>
          <Link to="/events" className={navLink}>
            Events
          </Link>
          <Link to="/gallery" className={navLink}>
            Gallery
          </Link>
          <Link to="/advertisements" className={navLink}>
            Advertisements
          </Link>
          <a
            href="https://forms.gle/9WZqvek69ZHVmghr8"
            target="_blank"
            rel="noopener noreferrer"
            className={navLink}
          >
            Members Registration
          </a>
          <Link to="/contact" className={navLink}>
            Contact Us
          </Link>
          <a
            href="https://kunbivivahbandhan.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${navLink} text-teal-dark`}
          >
            कुणबी जोडीदार
          </a>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <nav className="max-h-[80vh] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 shadow-xl md:hidden">
          <Link to="/" onClick={closeMenu} className={navLink}>
            <Home size={17} />
            Home
          </Link>

          {/* Mobile About */}
          <button
            onClick={() => setAboutOpen(!aboutOpen)}
            className={`${navLink} w-full justify-between`}
          >
            About Us
            <ChevronDown
              size={17}
              className={aboutOpen ? "rotate-180 transition" : "transition"}
            />
          </button>

          {aboutOpen && (
            <div className="ml-3 rounded-lg border-l-2 border-primary bg-slate-50 py-1">
              <Link
                to="/document-gallery"
                onClick={closeMenu}
                className={dropdownLink}
              >
                Document Gallery
              </Link>
              <Link
                to="/founder-members"
                onClick={closeMenu}
                className={dropdownLink}
              >
                Founder Members
              </Link>
              <Link
                to="/organization-profile"
                onClick={closeMenu}
                className={dropdownLink}
              >
                Organization Profile
              </Link>
            </div>
          )}

          {/* Mobile Activities */}
          <button
            onClick={() => setActivitiesOpen(!activitiesOpen)}
            className={`${navLink} w-full justify-between`}
          >
            Our Activities
            <ChevronDown
              size={17}
              className={
                activitiesOpen ? "rotate-180 transition" : "transition"
              }
            />
          </button>

          {activitiesOpen && (
            <div className="ml-3 rounded-lg border-l-2 border-primary bg-slate-50 py-1">
              <Link
                to="/activities"
                onClick={closeMenu}
                className={dropdownLink}
              >
                Activities
              </Link>
              <Link
                to="/future-plans"
                onClick={closeMenu}
                className={dropdownLink}
              >
                Future Plans
              </Link>
            </div>
          )}

          <Link to="/events" onClick={closeMenu} className={navLink}>
            Events
          </Link>

          <Link to="/gallery" onClick={closeMenu} className={navLink}>
            Gallery
          </Link>

          <Link to="/advertisements" onClick={closeMenu} className={navLink}>
            Advertisements
          </Link>

          <a
            href="https://forms.gle/9WZqvek69ZHVmghr8"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className={navLink}
          >
            Members Registration
          </a>

          <Link to="/join-us" onClick={closeMenu} className={navLink}>
            Join Us
          </Link>

          <Link to="/donate-us" onClick={closeMenu} className={navLink}>
            Donate Us
          </Link>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="mt-2 flex items-center gap-2 rounded-lg bg-primary px-4 py-3 font-bold text-white"
          >
            <Phone size={17} />
            Contact Us
          </Link>

          <a
            href="https://kunbivivahbandhan.in/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-2 flex items-center gap-2 rounded-lg bg-teal-light px-4 py-3 font-bold text-teal-dark"
          >
            <Heart size={17} />
            कुणबी जोडीदार
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;
