"use client";
import Header from "@/component/heder/page";
import Footer from "@/component/footer/page";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", overflowX: "hidden" }}>
      <Header />

      {/* ── SaaS SPLIT HERO SECTION ── */}
      <div style={{
        position: "relative",
        padding: "100px 48px",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        color: "#fff",
        overflow: "hidden"
      }}>
        {/* Abstract Background Shapes */}
        <div style={{ position: "absolute", top: -100, right: -100, width: 600, height: 600, background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(0,0,0,0) 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -150, left: -100, width: 500, height: 500, background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, rgba(0,0,0,0) 70%)", borderRadius: "50%" }} />

        <div style={{ maxWidth: "1300px", margin: "0 auto", display: "flex", alignItems: "center", gap: "60px", position: "relative", zIndex: 10 }}>

          {/* Left: Copy & CTAs */}
          <div style={{ flex: "1 1 500px", opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)" }}>
            <div style={{ display: "inline-block", padding: "6px 16px", background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "30px", color: "#60a5fa", fontSize: "13px", fontWeight: 700, marginBottom: "24px", letterSpacing: "0.5px" }}>
              ✨ THE FUTURE OF EDUCATION
            </div>
            <h1 style={{ fontSize: "56px", fontWeight: 900, lineHeight: 1.1, marginBottom: "24px", letterSpacing: "-1px" }}>
              Manage Your School<br />
              <span className="gradient-text" style={{ backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%)" }}>Intelligently.</span>
            </h1>
            <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.7)", lineHeight: 1.6, marginBottom: "40px", maxWidth: "540px" }}>
              Edu Management is the all-in-one platform that connects administrators, teachers, and students. Automate workflows, track performance, and focus on what truly matters: education.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/login" className="hover-lift" style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                color: "#fff", padding: "16px 36px", borderRadius: "12px",
                fontSize: "16px", fontWeight: 700, textDecoration: "none",
                boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)"
              }}>
                Access Portal
              </Link>
              <Link href="/about" className="hover-lift" style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff", padding: "16px 36px", borderRadius: "12px",
                fontSize: "16px", fontWeight: 700, textDecoration: "none",
                backdropFilter: "blur(10px)"
              }}>
                How it works
              </Link>
            </div>
          </div>

          {/* Right: Floating Visuals */}
          <div style={{ flex: "1 1 500px", position: "relative", height: "450px", display: "none", '@media (minWidth: 900px)': { display: "block" } } as any}>
            <div style={{
              position: "absolute", top: "20px", right: "20px", width: "100%", height: "100%",
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "24px", backdropFilter: "blur(12px)", padding: "24px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)", transform: "perspective(1000px) rotateY(-10deg) rotateX(5deg)",
              opacity: mounted ? 1 : 0, transition: "all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s"
            }}>
              {/* Fake Dashboard Mockup */}
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "16px", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "8px" }}><div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} /><div style={{ width: 12, height: 12, borderRadius: "50%", background: "#f59e0b" }} /><div style={{ width: 12, height: 12, borderRadius: "50%", background: "#10b981" }} /></div>
                <div style={{ width: 100, height: 12, background: "rgba(255,255,255,0.1)", borderRadius: "6px" }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <div style={{ height: "80px", background: "rgba(59,130,246,0.15)", borderRadius: "12px", padding: "12px" }}>
                  <div style={{ width: 30, height: 30, background: "#3b82f6", borderRadius: "8px", marginBottom: "12px" }} />
                  <div style={{ width: "60%", height: 8, background: "rgba(255,255,255,0.2)", borderRadius: "4px" }} />
                </div>
                <div style={{ height: "80px", background: "rgba(16,185,129,0.15)", borderRadius: "12px", padding: "12px" }}>
                  <div style={{ width: 30, height: 30, background: "#10b981", borderRadius: "8px", marginBottom: "12px" }} />
                  <div style={{ width: "60%", height: 8, background: "rgba(255,255,255,0.2)", borderRadius: "4px" }} />
                </div>
              </div>
              <div style={{ height: "140px", background: "rgba(255,255,255,0.05)", borderRadius: "12px", padding: "16px" }}>
                <div style={{ width: "40%", height: 12, background: "rgba(255,255,255,0.2)", borderRadius: "6px", marginBottom: "24px" }} />
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-end", height: "80px" }}>
                  {[40, 70, 50, 90, 60, 80].map((h, i) => (
                    <div key={i} style={{ flex: 1, background: "linear-gradient(to top, #3b82f6, #60a5fa)", height: `${h}%`, borderRadius: "4px" }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Glass Pill */}
            <div style={{
              position: "absolute", bottom: "40px", left: "-30px",
              background: "rgba(255,255,255,0.1)", backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.2)", borderRadius: "100px",
              padding: "16px 24px", display: "flex", alignItems: "center", gap: "16px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              animation: "float 6s ease-in-out infinite"
            }}>
              <div style={{ width: 44, height: 44, background: "#10b981", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>📈</div>
              <div>
                <div style={{ fontSize: "20px", fontWeight: 800 }}>98%</div>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Attendance Rate</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── BENTO GRID MODULES ── */}
      <div style={{ padding: "100px 48px", maxWidth: "1300px", margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#0f172a", letterSpacing: "-1px", marginBottom: "16px" }}>
            Everything you need. <span style={{ color: "#94a3b8" }}>Nothing you don't.</span>
          </h2>
          <p style={{ fontSize: "18px", color: "#64748b", maxWidth: "600px", margin: "0 auto" }}>
            Powerful modules designed to work seamlessly together, providing a unified experience for your entire institution.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          gridAutoRows: "minmax(250px, auto)"
        }}>

          {/* Bento Box 1: Students (Large) */}
          <div className="hover-lift" style={{
            gridColumn: "span 2",
            background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
            borderRadius: "32px", padding: "40px", position: "relative", overflow: "hidden",
            boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
          }}>
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ width: 64, height: 64, background: "#3b82f6", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", color: "#fff", marginBottom: "24px", boxShadow: "0 8px 16px rgba(59,130,246,0.2)" }}>👥</div>
              <h3 style={{ fontSize: "28px", fontWeight: 800, color: "#1e3a8a", marginBottom: "12px" }}>Student Management</h3>
              <p style={{ fontSize: "16px", color: "#3b82f6", maxWidth: "300px", lineHeight: 1.6 }}>Handle admissions, track academic history, and maintain comprehensive student records effortlessly.</p>
            </div>
            <div style={{ position: "absolute", bottom: -20, right: -20, fontSize: "200px", opacity: 0.05, transform: "rotate(-15deg)" }}>🎓</div>
          </div>

          {/* Bento Box 2: Finance (Tall) */}
          <div className="hover-lift" style={{
            gridRow: "span 2",
            background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
            borderRadius: "32px", padding: "40px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
          }}>
            <div style={{ width: 64, height: 64, background: "#f59e0b", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", color: "#fff", marginBottom: "24px", boxShadow: "0 8px 16px rgba(245,158,11,0.2)" }}>💳</div>
            <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#92400e", marginBottom: "12px" }}>Fee & Finance</h3>
            <p style={{ fontSize: "15px", color: "#b45309", lineHeight: 1.6, marginBottom: "32px" }}>Automate fee collections, generate invoices instantly, and track outstanding payments in real-time.</p>

            <div style={{ background: "#fff", borderRadius: "16px", padding: "16px", boxShadow: "0 4px 12px rgba(245,158,11,0.1)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", color: "#94a3b8" }}>Monthly Revenue</span>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#10b981" }}>+12.5%</span>
              </div>
              <div style={{ fontSize: "24px", fontWeight: 800, color: "#1e293b" }}>$45,200</div>
            </div>
          </div>

          {/* Bento Box 3: Academics */}
          <div className="hover-lift" style={{
            background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)",
            borderRadius: "32px", padding: "40px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
          }}>
            <div style={{ width: 64, height: 64, background: "#10b981", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", color: "#fff", marginBottom: "24px", boxShadow: "0 8px 16px rgba(16,185,129,0.2)" }}>📊</div>
            <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#064e3b", marginBottom: "12px" }}>Results & Grades</h3>
            <p style={{ fontSize: "15px", color: "#047857", lineHeight: 1.6 }}>Generate automated report cards and visualize student performance trends.</p>
          </div>

          {/* Bento Box 4: Teachers */}
          <div className="hover-lift" style={{
            background: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)",
            borderRadius: "32px", padding: "40px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
          }}>
            <div style={{ width: 64, height: 64, background: "#8b5cf6", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", color: "#fff", marginBottom: "24px", boxShadow: "0 8px 16px rgba(139,92,246,0.2)" }}>👨‍🏫</div>
            <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#4c1d95", marginBottom: "12px" }}>Faculty Hub</h3>
            <p style={{ fontSize: "15px", color: "#6d28d9", lineHeight: 1.6 }}>Manage teacher schedules, class assignments, and attendance records.</p>
          </div>

        </div>
      </div>

      <Footer />

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}