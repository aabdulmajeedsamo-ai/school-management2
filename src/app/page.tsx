"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  { text: "EXCELLENCE THROUGH KNOWLEDGE",        sub: "Shaping Tomorrow's Leaders Today" },
  { text: "EDUCATION IS OUR PASSPORT TO FUTURE", sub: "Excellence · Discipline · Knowledge" },
  { text: "BRIGHT FUTURES BEGIN HERE",            sub: "Quality Education for Every Student" },
];

export default function Home() {
  const [cur, setCur] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setInterval(() => goSlide(1), 4500);
    return () => clearInterval(t);
  });

  function goSlide(dir: number) {
    setShow(false);
    setTimeout(() => {
      setCur((c) => (c + dir + slides.length) % slides.length);
      setShow(true);
    }, 300);
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", margin: 0, background: "#fff" }}>

      {/* ANNOUNCEMENT BAR */}
      <div style={{
        background: "#1565C0",
        height: "38px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}>
        <div style={{
          whiteSpace: "nowrap",
          animation: "marquee 28s linear infinite",
          display: "inline-block",
          fontSize: "13px",
          color: "#fff",
          paddingLeft: "100%",
        }}>
          Admissions Open for Class 1 to 8 &nbsp;|&nbsp;
          New Academic Session starts from 1st April 2026 &nbsp;|&nbsp;
          Booklist &amp; Academic Calendars are uploaded &nbsp;|&nbsp;
          Block &amp; Detail Syl (PG-X) 2026/27 is updated &nbsp;&nbsp;&nbsp;&nbsp;
        </div>
      </div>

      {/* NAVBAR */}
      <header style={{
        background: "#fff",
        padding: "10px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 58, height: 58,
            borderRadius: "50%",
            background: "#1E3A5F",
            border: "3px solid #1565C0",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="13" width="24" height="13" rx="1" fill="white" />
              <polygon points="14,2 26,13 2,13" fill="#1565C0" />
              <rect x="11" y="17" width="6" height="9" fill="#F5A623" />
            </svg>
          </div>
          <span style={{
            fontSize: "22px",
            fontWeight: 800,
            color: "#1a6e1a",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}>
            EduManage School System
          </span>
        </div>

        {/* Nav Links */}
        <nav style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <Link href="/" style={{
            color: "#1565C0", fontWeight: 700, fontSize: "15px",
            padding: "8px 18px", textDecoration: "none",
            borderBottom: "2px solid #1565C0",
          }}>
            Home ▾
          </Link>
          <Link href="/about" style={{
            color: "#333", fontSize: "15px",
            padding: "8px 18px", textDecoration: "none", fontWeight: 500,
          }}>
            About
          </Link>
          <Link href="/contact" style={{
            color: "#333", fontSize: "15px",
            padding: "8px 18px", textDecoration: "none", fontWeight: 500,
          }}>
            Contact Us
          </Link>
          <Link href="/login" style={{
            background: "#1565C0", color: "#fff",
            fontSize: "15px", fontWeight: 700,
            padding: "10px 26px", borderRadius: "6px",
            textDecoration: "none", marginLeft: "12px",
          }}>
            Login
          </Link>
        </nav>
      </header>

      {/* HERO SLIDER */}
      <div style={{ position: "relative", height: "500px", overflow: "hidden" }}>

        {/* School Photo */}
        <Image
          src="/school.jfif"
          alt="School Building"
          fill
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
          priority
        />

        {/* Dark Overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,0.40)",
        }} />

        {/* Slide Text — center */}
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center", zIndex: 2, width: "90%",
          opacity: show ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}>
          <h1 style={{
            color: "#fff",
            fontSize: "42px",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "2px",
            textShadow: "2px 2px 14px rgba(0,0,0,0.8)",
            marginBottom: "14px",
            lineHeight: 1.2,
          }}>
            {slides[cur].text}
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: "18px",
            letterSpacing: "1px",
          }}>
            {slides[cur].sub}
          </p>
        </div>

        {/* Left Arrow */}
        <button onClick={() => goSlide(-1)} style={{
          position: "absolute", left: "20px", top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.15)",
          border: "2px solid rgba(255,255,255,0.5)",
          color: "#fff", width: 46, height: 46,
          borderRadius: "50%", fontSize: "22px",
          cursor: "pointer", zIndex: 3,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>‹</button>

        {/* Right Arrow */}
        <button onClick={() => goSlide(1)} style={{
          position: "absolute", right: "20px", top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.15)",
          border: "2px solid rgba(255,255,255,0.5)",
          color: "#fff", width: 46, height: 46,
          borderRadius: "50%", fontSize: "22px",
          cursor: "pointer", zIndex: 3,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>›</button>

        {/* Dots */}
        <div style={{
          position: "absolute", bottom: "20px",
          left: "50%", transform: "translateX(-50%)",
          display: "flex", gap: "8px", zIndex: 3,
        }}>
          {slides.map((_, i) => (
            <button key={i}
              onClick={() => {
                setShow(false);
                setTimeout(() => { setCur(i); setShow(true); }, 250);
              }}
              style={{
                width: i === cur ? 28 : 10,
                height: 10,
                borderRadius: "5px",
                border: "none",
                background: i === cur ? "#1565C0" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "width 0.3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* STATS BAR */}
      <div style={{ display: "flex", background: "#1565C0" }}>
        {[
          { icon: "🎓", n: "1,240+", l: "Students Enrolled" },
          { icon: "👥", n: "86",     l: "Teaching Staff" },
          { icon: "📚", n: "24",     l: "Active Classes" },
          { icon: "📊", n: "98%",    l: "Attendance Rate" },
        ].map((s, i) => (
          <div key={i} style={{
            flex: 1, padding: "20px 16px", textAlign: "center",
            borderRight: i < 3 ? "1px solid rgba(255,255,255,0.15)" : "none",
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: "14px",
          }}>
            <span style={{ fontSize: "28px" }}>{s.icon}</span>
            <div>
              <div style={{ color: "#F5A623", fontSize: "26px", fontWeight: 800 }}>{s.n}</div>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", marginTop: "2px" }}>{s.l}</div>
            </div>
          </div>
        ))}
      </div>

      {/* SYSTEM MODULES */}
      <div style={{ padding: "52px 48px", background: "#f8f9fa" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "28px", fontWeight: 900,
            color: "#1E3A5F", textTransform: "uppercase",
            letterSpacing: "1px", marginBottom: "8px",
          }}>
            System Modules
          </h2>
          <div style={{
            width: "60px", height: "3px",
            background: "#1565C0",
            margin: "0 auto 12px", borderRadius: "2px",
          }} />
          <p style={{ fontSize: "15px", color: "#666" }}>
            Manage your entire school from one smart platform
          </p>
        </div>

        {/* Row 1 */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          maxWidth: "1100px",
          margin: "0 auto 16px",
        }}>
          {[
            { icon: "👥", color: "#6366f1", bg: "#eef2ff", title: "Students",   desc: "Records aur admission" },
            { icon: "👨‍🏫", color: "#f59e0b", bg: "#fffbeb", title: "Teachers",   desc: "Staff management" },
            { icon: "📅", color: "#1565C0", bg: "#eff6ff", title: "Attendance", desc: "Roz ki hazri" },
            { icon: "📊", color: "#16a34a", bg: "#f0fdf4", title: "Results",    desc: "Exams aur grades" },
          ].map((m, i) => (
            <div key={i} style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px", padding: "20px",
              display: "flex", alignItems: "center", gap: "16px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}>
              <div style={{
                width: 48, height: 48, borderRadius: "10px",
                background: m.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "24px", flexShrink: 0,
              }}>
                {m.icon}
              </div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "3px" }}>{m.title}</div>
                <div style={{ fontSize: "12px", color: "#888" }}>{m.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}>
          {[
            { icon: "💳", color: "#10b981", bg: "#ecfdf5", title: "Fees",    desc: "Fee collection" },
            { icon: "📋", color: "#f97316", bg: "#fff7ed", title: "Courses", desc: "Subjects syllabus" },
            { icon: "📈", color: "#8b5cf6", bg: "#f5f3ff", title: "Reports", desc: "Analytics" },
            { icon: "🔒", color: "#ef4444", bg: "#fef2f2", title: "Admin",   desc: "Secure login" },
          ].map((m, i) => (
            <div key={i} style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px", padding: "20px",
              display: "flex", alignItems: "center", gap: "16px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}>
              <div style={{
                width: 48, height: 48, borderRadius: "10px",
                background: m.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "24px", flexShrink: 0,
              }}>
                {m.icon}
              </div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "3px" }}>{m.title}</div>
                <div style={{ fontSize: "12px", color: "#888" }}>{m.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: "#1E3A5F" }}>
        <div style={{
          padding: "40px 48px",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr",
          gap: "40px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}>

          {/* Admin Info */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              border: "3px solid #F5A623",
              overflow: "hidden", position: "relative", flexShrink: 0,
            }}>
              <Image
                src="/admin.jpeg"
                alt="Ahmed Khan"
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </div>
            <div>
              <div style={{ color: "#fff", fontSize: "18px", fontWeight: 700, marginBottom: "2px" }}>Ahmed Khan</div>
              <div style={{ color: "#F5A623", fontSize: "13px", fontWeight: 600, marginBottom: "12px" }}>System Administrator</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginBottom: "6px" }}>✉️ admin@edumanage.edu.pk</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginBottom: "6px" }}>📞 +92 300 1234567</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>📍 Sindh, Pakistan</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{
              color: "#fff", fontSize: "16px", fontWeight: 700,
              marginBottom: "16px", paddingBottom: "8px",
              borderBottom: "2px solid rgba(255,255,255,0.15)",
            }}>
              Quick Links
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px" }}>
              {[
                { l: "Home",              h: "/" },
                { l: "Privacy Policy",    h: "/" },
                { l: "About Us",          h: "/about" },
                { l: "Terms & Conditions",h: "/" },
                { l: "Contact Us",        h: "/contact" },
                { l: "Help & Support",    h: "/" },
              ].map((link, i) => (
                <Link key={i} href={link.h} style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "13px", textDecoration: "none",
                }}>
                  › {link.l}
                </Link>
              ))}
            </div>
          </div>

          {/* Stay Connected */}
          <div>
            <div style={{
              color: "#fff", fontSize: "16px", fontWeight: 700,
              marginBottom: "16px", paddingBottom: "8px",
              borderBottom: "2px solid rgba(255,255,255,0.15)",
            }}>
              Stay Connected
            </div>
            <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
              {[
                { bg: "#1877f2", label: "f" },
                { bg: "#1da1f2", label: "𝕏" },
                { bg: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", label: "ig" },
                { bg: "#ff0000", label: "▶" },
              ].map((s, i) => (
                <div key={i} style={{
                  width: 42, height: 42, borderRadius: "50%",
                  background: s.bg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer",
                }}>
                  {s.label}
                </div>
              ))}
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.8 }}>
              <strong style={{ color: "#fff" }}>EduManage School System</strong><br />
              Empowering Education Through Technology
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ padding: "14px 48px", textAlign: "center" }}>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>
            © 2025 EduManage School System. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}