import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo3 from "../assets/atorax_logo_non_trans.png";
import AdvancedApplyPopup from "./AdvancedApplyPopup";

const topNav = [
  { label: "ALL PROGRAMS", to: "/Advance" },
  { label: "SOFTWARE DEVELOPER WITH AI", to: "/SoftwareDeveloper" },
  { label: "AGENTIC AND GENAI", to: "/AgenticAndGenAI" },
  { label: "ALUMNI", to: "/Alumni" },
  { label: "MASTERCLASS", to: "/MasterClass" },
  { label: "CAREER ASSESSMENT", to: "/career-assessment" },
];

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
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
              {topNav.map((item) => (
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
              ))}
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
