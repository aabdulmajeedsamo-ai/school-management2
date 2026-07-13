"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ── ANNOUNCEMENT BAR ── */}
      <div style={{
        background: "#1E3A5F",
        height: "38px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}>
        <div style={{
          whiteSpace: "nowrap",
          animation: "marquee 35s linear infinite",
          display: "inline-block",
          fontSize: "13.5px",
          color: "rgba(255,255,255,0.9)",
          paddingLeft: "100%",
          letterSpacing: "0.5px",
          fontWeight: 500
        }}>
          ✨ Admissions Open for Class 1 to 12 &nbsp;&nbsp;|&nbsp;&nbsp;
          📅 New Academic Session starts from 1st April 2026 &nbsp;&nbsp;|&nbsp;&nbsp;
          📚 Booklist &amp; Academic Calendars are uploaded &nbsp;&nbsp;|&nbsp;&nbsp;
          📝 Block &amp; Detail Syl (PG-X) 2026/27 is updated &nbsp;&nbsp;&nbsp;&nbsp;
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* ── NAVBAR ── */}
      <header className={scrolled ? "glass-panel" : ""} style={{
        background: scrolled ? "rgba(255, 255, 255, 0.85)" : "#fff",
        padding: scrolled ? "12px 48px" : "16px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.08)" : "0 2px 8px rgba(0,0,0,0.03)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      }}>
        {/* Logo */}
        <Link href="/" className="hover-scale" style={{ display: "flex", alignItems: "center", gap: "16px", cursor: "pointer" }}>
          <div style={{
            width: 52, height: 52,
            borderRadius: "14px",
            background: "linear-gradient(135deg, #1E3A5F 0%, #1565C0 100%)",
            boxShadow: "0 4px 12px rgba(21, 101, 192, 0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="13" width="24" height="13" rx="2" fill="white" />
              <polygon points="14,2 26,13 2,13" fill="rgba(255,255,255,0.9)" />
              <rect x="11" y="17" width="6" height="9" fill="#F5A623" rx="1" />
            </svg>
          </div>
          <span style={{
            fontSize: "24px",
            fontWeight: 800,
            color: "#1E3A5F",
            letterSpacing: "-0.5px",
          }}>
            EduManage
          </span>
        </Link>

        {/* Nav Links */}
        <nav style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <Link href="/" className="nav-link active" style={{
            color: "#1565C0", fontWeight: 600, fontSize: "15px",
            padding: "8px 0",
          }}>
            Home
          </Link>
          <Link href="/about" className="nav-link" style={{
            color: "#475569", fontSize: "15px", fontWeight: 500,
            padding: "8px 0",
          }}>
            About
          </Link>
          <Link href="/contact" className="nav-link" style={{
            color: "#475569", fontSize: "15px", fontWeight: 500,
            padding: "8px 0",
          }}>
            Contact Us
          </Link>
          <Link href="/login" className="btn-primary" style={{
            fontSize: "15px", fontWeight: 600,
            padding: "10px 28px", borderRadius: "8px",
            marginLeft: "8px",
          }}>
            Login
          </Link>
        </nav>
      </header>
    </>
  );
}