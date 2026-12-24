import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo3 from "../assets/atorax_logo_non_trans.png";
import AdvancedApplyPopup from "./AdvancedApplyPopup";

const programCourses = [
  { label: "Data Analytics & Generative AI", duration: "4 Months", to: "/DataAnalytics" },
  { label: "Full Stack Development + AI", duration: "4 Months", to: "/AIFullStack" },
  { label: "Software Developer with AI", duration: "6 Months", to: "/SoftwareDeveloper" },
  { label: "Agentic AI & Generative AI", duration: "6 Months", to: "/AgenticAndGenAI" },
];

const topNav = [
  { label: "ALL PROGRAMS", to: "/#programs", isDropdown: true },
  { label: "SOFTWARE DEVELOPER WITH AI", to: "/SoftwareDeveloper" },
  { label: "AGENTIC AND GENAI", to: "/AgenticAndGenAI" },
  { label: "ALUMNI", to: "/Alumni" },
  { label: "MASTERCLASS", to: "/MasterClass" },
  { label: "CAREER ASSESSMENT", to: "/career-assessment" },
];

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [isMobileProgramsOpen, setIsMobileProgramsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const programsRef = useRef(null);
  const location = useLocation();
  const [showPopup, setShowPopup] = useState(false);

  const isOnCoursePage = programCourses.some(
    (c) => c.to.toLowerCase() === location.pathname.toLowerCase()
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileOpen(false);
        setIsProgramsOpen(false);
      } else if (programsRef.current && !programsRef.current.contains(event.target)) {
        setIsProgramsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProgramsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsProgramsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileOpen]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        .atx-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(15, 23, 42, 0.90);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          transition: box-shadow 0.2s, background 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .atx-header.scrolled {
          background: rgba(15, 23, 42, 0.96);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .atx-header-inner {
          max-width: 1440px; /* Increased to allow more room for links */
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
          gap: 16px;
        }
        .atx-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0; /* Prevents logo from crushing */
        }
        .atx-logo img {
          height: 200px;
          width: auto;
          object-fit: contain;
          margin: -64px 0;
          transform: translateY(-12px);
        }
        .atx-nav {
          display: flex;
          align-items: center;
          gap: 2px; /* Reduced gap */
        }
        .atx-nav-link {
          color: #F8FAFC;
          font-size: 14px;
          font-weight: 500;
          padding: 7px 10px; /* Reduced horizontal padding */
          border-radius: 6px;
          text-decoration: none;
          transition: color 0.18s, background 0.18s;
          white-space: nowrap;
        }
        .atx-nav-link:hover {
          color: #2DD4BF;
          background: rgba(45, 212, 191, 0.1);
        }
        .atx-nav-link.active {
          color: #2DD4BF;
          background: rgba(45, 212, 191, 0.15);
        }
        .atx-dropdown-wrap {
          position: relative;
        }
        .atx-dropdown-trigger {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-family: inherit;
        }
        .atx-dropdown-chevron {
          transition: transform 0.2s ease;
        }
        .atx-dropdown-chevron.open {
          transform: rotate(180deg);
        }
        .atx-dropdown-menu {
          position: absolute;
          top: calc(100% + 10px);
          left: 0;
          width: 320px;
          background: #0F172A;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 8px;
          box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);
          z-index: 150;
          animation: atxDropIn 0.16s ease-out forwards;
        }
        @keyframes atxDropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .atx-dropdown-heading {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #94A3B8;
          padding: 6px 10px 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 4px;
        }
        .atx-dropdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.16s ease;
        }
        .atx-dropdown-item:hover,
        .atx-dropdown-item.active {
          background: rgba(45, 212, 191, 0.12);
        }
        .atx-dropdown-item-title {
          font-size: 13.5px;
          font-weight: 600;
          color: #F8FAFC;
          line-height: 1.3;
          display: block;
        }
        .atx-dropdown-item:hover .atx-dropdown-item-title,
        .atx-dropdown-item.active .atx-dropdown-item-title {
          color: #2DD4BF;
        }
        .atx-dropdown-item-meta {
          font-size: 11px;
          color: #94A3B8;
          display: block;
          margin-top: 2px;
        }
        .atx-drawer-sublist {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 4px 0 8px 14px;
          border-left: 1px solid rgba(45, 212, 191, 0.25);
          margin: 2px 0 6px 14px;
        }
        .atx-drawer-sublink {
          display: flex;
          flex-direction: column;
          padding: 9px 12px;
          border-radius: 8px;
          text-decoration: none;
          color: #E2E8F0;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .atx-drawer-sublink:hover,
        .atx-drawer-sublink.active {
          background: rgba(45, 212, 191, 0.1);
          color: #2DD4BF;
        }
        .atx-masterclass-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          padding: 6px 10px;
          border-radius: 6px;
          background: transparent;
          color: #F8FAFC;
          text-decoration: none;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          transition: background 0.18s, color 0.18s;
          border: 1px solid rgba(255,255,255,0.2);
          white-space: nowrap;
        }
        .atx-masterclass-btn:hover {
          background: rgba(45, 212, 191, 0.1);
          color: #2DD4BF;
        }
        .atx-nav-divider {
          width: 1px;
          height: 20px;
          background: rgba(255,255,255,0.2);
          margin: 0 6px;
          flex-shrink: 0;
        }
        .atx-login-btn {
          color: #F8FAFC;
          font-size: 14px;
          font-weight: 500;
          padding: 7px 12px;
          border-radius: 6px;
          text-decoration: none;
          transition: color 0.18s;
          white-space: nowrap;
        }
        .atx-login-btn:hover {
          color: #2DD4BF;
        }
        .atx-enroll-btn {
          background: #009E82;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          transition: background 0.18s, transform 0.18s, box-shadow 0.18s;
          white-space: nowrap;
          box-shadow: 0 2px 12px rgba(0,158,130,0.25);
          flex-shrink: 0;
        }
        .atx-enroll-btn:hover {
          background: #00B894;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(0,184,148,0.35);
        }
        .atx-hamburger {
          display: none;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          border-radius: 8px;
          color: #F8FAFC;
          cursor: pointer;
          transition: color 0.18s, background 0.18s;
          flex-shrink: 0;
        }
        .atx-hamburger:hover {
          color: #2DD4BF;
          background: rgba(255, 255, 255, 0.06);
        }
        .atx-drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 23, 0.65);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 190;
          animation: atxFadeIn 0.2s ease forwards;
        }
        .atx-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: min(320px, 85vw);
          height: 100dvh;
          background: #0F172A;
          border-left: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: -16px 0 48px rgba(0, 0, 0, 0.5);
          z-index: 200;
          display: flex;
          flex-direction: column;
          padding: 16px 20px 24px;
          animation: atxSlideIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          font-family: 'Inter', sans-serif;
        }
        @keyframes atxFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes atxSlideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .atx-drawer-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          margin-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .atx-drawer-title {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #94A3B8;
        }
        .atx-drawer-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: #F8FAFC;
          cursor: pointer;
          transition: background 0.18s, color 0.18s;
        }
        .atx-drawer-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #2DD4BF;
        }
        .atx-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          overflow-y: auto;
        }
        .atx-drawer-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          color: #E2E8F0;
          text-decoration: none;
          transition: color 0.15s, background 0.15s;
        }
        .atx-drawer-link:hover,
        .atx-drawer-link.active {
          color: #2DD4BF;
          background: rgba(45, 212, 191, 0.1);
        }
        .atx-drawer-footer {
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .atx-drawer-login {
          display: block;
          text-align: center;
          padding: 11px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #F8FAFC;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.15s, border-color 0.15s;
        }
        .atx-drawer-login:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.25);
        }
        .atx-drawer-enroll {
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          background: #009E82;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0,158,130,0.3);
          transition: background 0.18s;
        }
        .atx-drawer-enroll:hover {
          background: #00B894;
        }
        @media (max-width: 1350px) {
          .atx-nav { display: none; }
          .atx-hamburger { display: flex; }
        }
        @media (max-width: 768px) {
          .atx-header-inner {
            height: 60px;
            padding: 0 16px;
          }
          .atx-logo img {
            height: 120px;
            margin: -36px 0;
            transform: translateY(-6px);
          }
        }
      `}</style>

      <header ref={menuRef} className={`atx-header${scrolled ? " scrolled" : ""}`}>
        <div className="atx-header-inner">
          <Link to="/" className="atx-logo" style={{ display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
            <img src={logo3} alt="Atorax logo" />
            {/* <span style={{ color: '#F8FAFC', fontSize: '18px', fontWeight: '800', letterSpacing: '1.5px' }}>ATORAX</span> */}
          </Link>

          <nav className="atx-nav">
            {topNav.map((item) => {
              if (item.isDropdown) {
                return (
                  <div key={item.label} ref={programsRef} className="atx-dropdown-wrap">
                    <button
                      type="button"
                      aria-expanded={isProgramsOpen}
                      aria-haspopup="menu"
                      onClick={() => setIsProgramsOpen((prev) => !prev)}
                      className={`atx-nav-link atx-dropdown-trigger${isProgramsOpen || isOnCoursePage ? " active" : ""}`}
                    >
                      {item.label}
                      <svg
                        className={`atx-dropdown-chevron${isProgramsOpen ? " open" : ""}`}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {isProgramsOpen && (
                      <div className="atx-dropdown-menu" role="menu">
                        <div className="atx-dropdown-heading">Our 4 Tech Programs</div>
                        {programCourses.map((course) => {
                          const isCurrent =
                            location.pathname.toLowerCase() === course.to.toLowerCase();
                          return (
                            <Link
                              key={course.to}
                              to={course.to}
                              role="menuitem"
                              onClick={() => setIsProgramsOpen(false)}
                              className={`atx-dropdown-item${isCurrent ? " active" : ""}`}
                            >
                              <span>
                                <span className="atx-dropdown-item-title">{course.label}</span>
                                <span className="atx-dropdown-item-meta">{course.duration} Program</span>
                              </span>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 18l6-6-6-6" />
                              </svg>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }
              if (item.to === "/MasterClass") {
                return (
                  <Link key={item.to} to={item.to} className="atx-masterclass-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    {item.label}
                  </Link>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`atx-nav-link${location.pathname.toLowerCase() === item.to.toLowerCase() ? " active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="atx-nav-divider" />
            <Link to="/login" className="atx-login-btn">LOGIN</Link>
            <button onClick={() => setShowPopup(true)} className="atx-enroll-btn">
              REQUEST A CALLBACK
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setIsMobileOpen((v) => !v)}
            className="atx-hamburger"
            aria-label="Toggle menu"
            aria-expanded={isMobileOpen}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {isMobileOpen && (
        <>
          <div className="atx-drawer-backdrop" onClick={() => setIsMobileOpen(false)} />
          <aside className="atx-drawer" aria-label="Mobile navigation">
            <div className="atx-drawer-head">
              <span className="atx-drawer-title">Menu</span>
              <button
                type="button"
                className="atx-drawer-close"
                onClick={() => setIsMobileOpen(false)}
                aria-label="Close menu"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="atx-drawer-links">
              {topNav.map((item) => {
                if (item.isDropdown) {
                  return (
                    <div key={item.label}>
                      <button
                        type="button"
                        aria-expanded={isMobileProgramsOpen}
                        onClick={() => setIsMobileProgramsOpen((prev) => !prev)}
                        className={`atx-drawer-link${isOnCoursePage ? " active" : ""}`}
                        style={{ width: "100%", background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit" }}
                      >
                        <span>{item.label}</span>
                        <svg
                          className={`atx-dropdown-chevron${isMobileProgramsOpen ? " open" : ""}`}
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                      {isMobileProgramsOpen && (
                        <div className="atx-drawer-sublist">
                          {programCourses.map((course) => {
                            const isCurrent =
                              location.pathname.toLowerCase() === course.to.toLowerCase();
                            return (
                              <Link
                                key={course.to}
                                to={course.to}
                                onClick={() => setIsMobileOpen(false)}
                                className={`atx-drawer-sublink${isCurrent ? " active" : ""}`}
                              >
                                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{course.label}</span>
                                <span style={{ fontSize: 11, color: "#94A3B8" }}>{course.duration} Program</span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsMobileOpen(false)}
                    className={`atx-drawer-link${location.pathname.toLowerCase() === item.to.toLowerCase() ? " active" : ""}`}
                  >
                    <span>{item.label}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </Link>
                );
              })}
            </nav>

            <div className="atx-drawer-footer">
              <Link to="/login" onClick={() => setIsMobileOpen(false)} className="atx-drawer-login">
                LOGIN
              </Link>
              <button
                type="button"
                className="atx-drawer-enroll"
                onClick={() => { setShowPopup(true); setIsMobileOpen(false); }}
              >
                Request a Callback
              </button>
            </div>
          </aside>
        </>
      )}

      {showPopup && <AdvancedApplyPopup onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default Header;
