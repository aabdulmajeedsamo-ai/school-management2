"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function ReportsPage() {
  const router = useRouter();
  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) router.push("/login");
  }, [router]);

  const subjects = [
    { name: "Mathematics", marks: [65, 70, 75, 82, 88], color: "#6366f1", grade: "A"  },
    { name: "Science",     marks: [60, 65, 72, 75, 80], color: "#10b981", grade: "B+" },
    { name: "Urdu",        marks: [70, 75, 80, 85, 88], color: "#f59e0b", grade: "A+" },
    { name: "English",     marks: [55, 60, 65, 68, 70], color: "#3b82f6", grade: "B"  },
    { name: "Islamiat",    marks: [80, 84, 88, 90, 92], color: "#8b5cf6", grade: "A+" },
    { name: "Pak Studies", marks: [65, 68, 72, 75, 78], color: "#ef4444", grade: "A"  },
  ];

  const exams = ["1st Term", "2nd Term", "Mid Term", "3rd Term", "Final"];

  const attendance = [
    { month: "July",      present: 22, total: 24 },
    { month: "August",    present: 20, total: 22 },
    { month: "September", present: 24, total: 26 },
    { month: "October",   present: 21, total: 23 },
    { month: "November",  present: 19, total: 22 },
    { month: "December",  present: 18, total: 20 },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* SIDEBAR */}
      <div style={{ width: "220px", background: "#1E3A5F", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", border: "3px solid #F5A623", overflow: "hidden", position: "relative", margin: "0 auto 8px" }}>
            <Image src="/admin.jpg.jpeg" alt="Student" fill style={{ objectFit: "cover", objectPosition: "top" }} />
          </div>
          <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700 }}>Abdul Majeed</div>
          <div style={{ color: "#F5A623", fontSize: "11px" }}>Class 10-A</div>
        </div>
        <nav style={{ flex: 1, padding: "12px 0" }}>
          {[
            { label: "Dashboard",     href: "/dashboard",               icon: "📊" },
            { label: "Profile",       href: "/dashboard/profile",       icon: "👤" },
            { label: "Timetable",     href: "/dashboard/timetable",     icon: "📅" },
            { label: "Fees",          href: "/dashboard/fees",          icon: "💳" },
            { label: "Reports",       href: "/dashboard/reports",       icon: "📈" },
            { label: "Announcements", href: "/dashboard/announcements", icon: "📢" },
          ].map((l, i) => (
            <Link key={i} href={l.href}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "9px 16px", textDecoration: "none", fontSize: "13px",
                color: l.href === "/dashboard/reports" ? "#fff" : "rgba(255,255,255,0.65)",
                background: l.href === "/dashboard/reports" ? "rgba(255,255,255,0.12)" : "transparent",
                borderLeft: l.href === "/dashboard/reports" ? "3px solid #F5A623" : "3px solid transparent"
              }}>
              <span>{l.icon}</span><span>{l.label}</span>
            </Link>
          ))}
        </nav>
        <button onClick={() => { localStorage.removeItem("isLoggedIn"); router.push("/"); }}
          style={{ margin: "12px", background: "#dc2626", border: "none", color: "#fff", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px", fontWeight: 700 }}>
          🚪 Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, background: "#f8f9fa" }}>
        <header style={{ background: "#fff", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div>
            <h1 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F", margin: 0 }}>📈 Progress Reports</h1>
            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Academic Performance Analysis</p>
          </div>
          <button onClick={() => window.print()}
            style={{ background: "#1565C0", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
            🖨️ Print Report
          </button>
        </header>

        <div style={{ padding: "24px" }}>

          {/* Summary Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "24px" }}>
            {[
              { icon: "📊", label: "Overall %",    val: "80%",  color: "#1565C0", bg: "#eff6ff" },
              { icon: "🏆", label: "Overall Grade", val: "A",   color: "#16a34a", bg: "#f0fdf4" },
              { icon: "🎯", label: "Class Rank",   val: "3rd",  color: "#f59e0b", bg: "#fffbeb" },
              { icon: "📅", label: "Attendance",   val: "92%",  color: "#8b5cf6", bg: "#f5f3ff" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "12px", padding: "18px", display: "flex", alignItems: "center", gap: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "10px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: "11px", color: "#888" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "20px", marginBottom: "20px" }}>

            {/* Marks Progress Chart */}
            <div style={{ background: "#fff", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "4px" }}>📊 Marks Progress by Exam</h3>
              <p style={{ fontSize: "12px", color: "#888", marginBottom: "20px" }}>Performance across all exams</p>
              {subjects.map((s, si) => (
                <div key={si} style={{ marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: s.color }}>{s.name}</span>
                    <span style={{ fontSize: "12px", color: "#888" }}>Final: {s.marks[4]}/100</span>
                  </div>
                  <div style={{ display: "flex", gap: "3px", alignItems: "flex-end", height: "50px" }}>
                    {s.marks.map((m, mi) => (
                      <div key={mi} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                        <span style={{ fontSize: "9px", color: "#888" }}>{m}</span>
                        <div style={{ width: "100%", height: `${m * 0.4}px`, background: s.color, borderRadius: "3px 3px 0 0", opacity: 0.7 + mi * 0.06 }} />
                        <span style={{ fontSize: "9px", color: "#aaa" }}>{exams[mi].slice(0, 3)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Attendance Chart */}
            <div style={{ background: "#fff", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "4px" }}>📅 Monthly Attendance</h3>
              <p style={{ fontSize: "12px", color: "#888", marginBottom: "20px" }}>Present vs Total days</p>
              {attendance.map((a, i) => {
                const pct = Math.round((a.present / a.total) * 100);
                return (
                  <div key={i} style={{ marginBottom: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <span style={{ fontSize: "12px", fontWeight: 500, color: "#333" }}>{a.month}</span>
                      <span style={{ fontSize: "12px", color: pct >= 90 ? "#16a34a" : "#f59e0b", fontWeight: 600 }}>{pct}%</span>
                    </div>
                    <div style={{ background: "#f3f4f6", borderRadius: "4px", height: "8px" }}>
                      <div style={{ width: `${pct}%`, height: "8px", borderRadius: "4px", background: pct >= 90 ? "#16a34a" : "#f59e0b" }} />
                    </div>
                    <div style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>{a.present}/{a.total} days</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Result Table */}
          <div style={{ background: "#fff", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "16px" }}>📋 Subject-wise Result</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Subject", "1st", "2nd", "Mid", "3rd", "Final", "Grade", "Status"].map((h, i) => (
                    <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontSize: "12px", color: "#888", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {subjects.map((s, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "11px 14px", fontSize: "13px", fontWeight: 600, color: s.color }}>{s.name}</td>
                    {s.marks.map((m, mi) => (
                      <td key={mi} style={{ padding: "11px 14px", fontSize: "13px", color: m >= 80 ? "#16a34a" : m >= 60 ? "#f59e0b" : "#dc2626", fontWeight: 600 }}>{m}</td>
                    ))}
                    <td style={{ padding: "11px 14px" }}>
                      <span style={{ background: s.color + "20", color: s.color, fontSize: "12px", fontWeight: 700, padding: "3px 10px", borderRadius: "10px" }}>{s.grade}</span>
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <span style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "12px", fontWeight: 700, padding: "3px 10px", borderRadius: "10px" }}>Pass</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}