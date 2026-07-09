
"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  { text: "BUILDING BRIGHT FUTURES TOGETHER",    sub: "Empowering Students. Supporting Teachers. Strengthening Schools." },
  { text: "EDUCATION IS OUR PASSPORT TO FUTURE", sub: "Excellence · Discipline · Knowledge" },
  { text: "EXCELLENCE THROUGH KNOWLEDGE",        sub: "Quality Education for Every Student" },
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
    setTimeout(() => { setCur(c => (c + dir + slides.length) % slides.length); setShow(true); }, 300);
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", margin: 0 }}>

      {/* ANNOUNCEMENT */}
      <div style={{ background: "#1565C0", height: "36px", overflow: "hidden", display: "flex", alignItems: "center", gap: "10px", paddingLeft: "16px" }}>
        <span>📢</span>
        <div style={{ whiteSpace: "nowrap", animation: "marquee 30s linear infinite", display: "inline-block" }}>
          <span style={{ color: "#fff", fontSize: "13px" }}>
            Admissions Open Classes 1–8 &nbsp;|&nbsp; New Session: 1st April 2026 &nbsp;|&nbsp; Fee vouchers available &nbsp;|&nbsp; Result cards ready &nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>

      {/* NAVBAR */}
      <header style={{ background: "#fff", padding: "10px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 10px rgba(0,0,0,0.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#1E3A5F", border: "3px solid #1565C0", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="13" width="24" height="13" rx="1" fill="white" />
              <polygon points="14,2 26,13 2,13" fill="#1a8fd1" />
              <rect x="11" y="17" width="6" height="9" fill="#F5A623" />
            </svg>
          </div>
          <span style={{ fontSize: "21px", fontWeight: 800, color: "#1a6e1a", textTransform: "uppercase" }}>
            EduManage School System
          </span>
        </div>
        <nav style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <Link href="/"        style={{ color: "#1565C0", fontWeight: 700, fontSize: "15px", padding: "8px 16px", textDecoration: "none", borderBottom: "2px solid #1565C0" }}>Home</Link>
          <Link href="/about"   style={{ color: "#333", fontSize: "15px", padding: "8px 16px", textDecoration: "none" }}>About</Link>
          <Link href="/contact" style={{ color: "#333", fontSize: "15px", padding: "8px 16px", textDecoration: "none" }}>Contact</Link>
          <Link href="/login"   style={{ background: "#1565C0", color: "#fff", fontSize: "14px", fontWeight: 700, padding: "9px 22px", borderRadius: "8px", textDecoration: "none", marginLeft: "8px" }}>Login</Link>
        </nav>
      </header>

      {/* HERO */}
      <div style={{ position: "relative", height: "500px", overflow: "hidden", background: "#111" }}>
        <Image src="/school.png" alt="School" fill style={{ objectFit: "cover", objectPosition: "center top" }} priority />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.1) 100%)" }} />

        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", zIndex: 2, width: "90%", opacity: show ? 1 : 0, transition: "opacity 0.4s ease" }}>
          <h1 style={{ color: "#fff", fontSize: "38px", fontWeight: 900, textTransform: "uppercase", letterSpacing: "2px", textShadow: "2px 2px 14px rgba(0,0,0,0.9)", marginBottom: "14px", lineHeight: 1.2 }}>
            {slides[cur].text}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "16px" }}>{slides[cur].sub}</p>
          <div style={{ marginTop: "24px", display: "flex", gap: "12px", justifyContent: "center" }}>
            <Link href="/login" style={{ background: "#1565C0", color: "#fff", padding: "12px 28px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", fontWeight: 700 }}>
              Login to Portal →
            </Link>
            <Link href="/about" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "12px 28px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", border: "1px solid rgba(255,255,255,0.35)" }}>
              Learn More
            </Link>
          </div>
        </div>

        <button onClick={() => goSlide(-1)} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.35)", color: "#fff", width: 44, height: 44, borderRadius: "50%", fontSize: "20px", cursor: "pointer", zIndex: 3 }}>‹</button>
        <button onClick={() => goSlide(1)}  style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.35)", color: "#fff", width: 44, height: 44, borderRadius: "50%", fontSize: "20px", cursor: "pointer", zIndex: 3 }}>›</button>

        <div style={{ position: "absolute", bottom: "18px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px", zIndex: 3 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => { setShow(false); setTimeout(() => { setCur(i); setShow(true); }, 250); }}
              style={{ width: i === cur ? 24 : 10, height: 10, borderRadius: "5px", border: "none", background: i === cur ? "#F5A623" : "rgba(255,255,255,0.45)", cursor: "pointer", transition: "width 0.3s" }} />
          ))}
        </div>
      </div>

      {/* STATS */}
      <div style={{ display: "flex", background: "#1565C0" }}>
        {[
          { icon: "🎓", n: "1,450+", l: "Students Enrolled" },
          { icon: "👨‍🏫", n: "95+",    l: "Qualified Teachers" },
          { icon: "📚", n: "32",     l: "Active Classes" },
          { icon: "📊", n: "96%",    l: "Attendance Rate" },
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, padding: "18px 16px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
            <div style={{ fontSize: "22px", marginBottom: "4px" }}>{s.icon}</div>
            <div style={{ color: "#F5A623", fontSize: "24px", fontWeight: 800 }}>{s.n}</div>
            <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "12px", marginTop: "3px" }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* WHO CAN LOGIN */}
      <div style={{ padding: "48px 40px", background: "#fff" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 900, color: "#1E3A5F", marginBottom: "8px", textTransform: "uppercase" }}>Our Portal Access</h2>
          <p style={{ fontSize: "15px", color: "#666" }}>Different roles — one smart platform</p>
          <div style={{ width: "60px", height: "4px", background: "#1565C0", margin: "12px auto 0", borderRadius: "2px" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px", maxWidth: "900px", margin: "0 auto" }}>
          {[
            { icon: "🔐", role: "Admin",     desc: "Full system control & management",  color: "#1565C0", bg: "#eff6ff" },
            { icon: "👨‍🏫", role: "Teacher",   desc: "Class, attendance & marks entry",   color: "#10b981", bg: "#ecfdf5" },
            { icon: "🎓", role: "Student",   desc: "View results, timetable & fees",     color: "#6366f1", bg: "#eef2ff" },
            { icon: "💳", role: "Finance",   desc: "Fee collection & accounts",          color: "#f59e0b", bg: "#fffbeb" },
            { icon: "📚", role: "Librarian", desc: "Books & library management",         color: "#8b5cf6", bg: "#f5f3ff" },
          ].map((r, i) => (
            <Link key={i} href="/login"
              style={{ background: r.bg, border: `2px solid ${r.color}30`, borderRadius: "14px", padding: "20px 14px", textAlign: "center", textDecoration: "none", display: "block" }}>
              <div style={{ fontSize: "32px", marginBottom: "10px" }}>{r.icon}</div>
              <div style={{ fontSize: "14px", fontWeight: 700, color: r.color, marginBottom: "6px" }}>{r.role}</div>
              <div style={{ fontSize: "11px", color: "#777", lineHeight: 1.5 }}>{r.desc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* MODULES */}
      <div style={{ padding: "48px 40px", background: "#f8f9fa" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 900, color: "#1E3A5F", textTransform: "uppercase", marginBottom: "8px" }}>Our System Modules</h2>
          <p style={{ fontSize: "15px", color: "#666" }}>One platform to manage your entire school efficiently</p>
          <div style={{ width: "60px", height: "4px", background: "#1565C0", margin: "12px auto 0", borderRadius: "2px" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {[
            { icon: "👥", color: "#6366f1", bg: "#eef2ff", title: "Students",   desc: "Manage student records & admission" },
            { icon: "👨‍🏫", color: "#f59e0b", bg: "#fffbeb", title: "Teachers",   desc: "Staff profiles & assignments" },
            { icon: "📅", color: "#1565C0", bg: "#eff6ff", title: "Attendance", desc: "Daily attendance tracking" },
            { icon: "📊", color: "#22c55e", bg: "#f0fdf4", title: "Results",    desc: "Exams, grades & performance" },
            { icon: "💳", color: "#10b981", bg: "#ecfdf5", title: "Fees",       desc: "Fee collection & tracking" },
            { icon: "📋", color: "#f97316", bg: "#fff7ed", title: "Courses",    desc: "Subjects & syllabus" },
            { icon: "📈", color: "#8b5cf6", bg: "#f5f3ff", title: "Reports",    desc: "Smart analytics & reports" },
            { icon: "🔒", color: "#ef4444", bg: "#fef2f2", title: "Admin",      desc: "Secure access & control" },
          ].map((m, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "20px", display: "flex", alignItems: "flex-start", gap: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ width: 44, height: 44, borderRadius: "10px", background: m.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>{m.icon}</div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: m.color, marginBottom: "4px" }}>{m.title}</div>
                <div style={{ fontSize: "12px", color: "#777", lineHeight: 1.5 }}>{m.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div style={{ background: "#1E3A5F", padding: "40px 48px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "36px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", border: "3px solid #F5A623", overflow: "hidden", position: "relative", flexShrink: 0 }}>
              <Image src="/admin.png" alt="Abdul Majeed" fill style={{ objectFit: "cover", objectPosition: "top center" }} />
            </div>
            <div>
              <div style={{ color: "#fff", fontSize: "16px", fontWeight: 700, marginBottom: "2px" }}>Abdul Majeed</div>
              <div style={{ color: "#F5A623", fontSize: "12px", fontWeight: 600, marginBottom: "10px" }}>System Administrator</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", marginBottom: "5px" }}>✉️ admin@edumanage.edu.pk</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px" }}>📞 +92 300 1234567</div>
            </div>
          </div>
          <div>
            <div style={{ color: "#F5A623", fontSize: "13px", fontWeight: 700, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>Quick Links</div>
            {["Home", "About Us", "Contact Us", "Login"].map((l, i) => (
              <div key={i} style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "8px", cursor: "pointer" }}>› {l}</div>
            ))}
          </div>
          <div>
            <div style={{ color: "#F5A623", fontSize: "13px", fontWeight: 700, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>Modules</div>
            {["Students", "Teachers", "Attendance", "Results", "Fees"].map((l, i) => (
              <div key={i} style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "8px", cursor: "pointer" }}>› {l}</div>
            ))}
          </div>
          <div>
            <div style={{ color: "#F5A623", fontSize: "13px", fontWeight: 700, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>Contact</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "8px" }}>📍 Sindh, Pakistan</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "8px" }}>📞 +92-42-99220061</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "8px" }}>✉️ admin@edumanage.edu.pk</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px" }}>🕐 Mon–Sat: 8AM – 4PM</div>
          </div>
        </div>
        <div style={{ background: "#0d1f35", padding: "14px 48px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>© 2025 EduManage School System · All rights reserved</div>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms", "Downloads"].map((l, i) => (
              <span key={i} style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
      `}</style>
    </div>
  );
}