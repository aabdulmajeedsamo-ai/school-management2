"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [name, setName] = useState("Abdul Majeed");

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) router.push("/login");
    const n = localStorage.getItem("userName");
    if (n) setName(n);
  }, [router]);

  const subjects = [
    { icon: "📐", name: "Mathematics", marks: 82, grade: "A",  color: "#6366f1" },
    { icon: "🔬", name: "Science",     marks: 75, grade: "B+", color: "#10b981" },
    { icon: "📖", name: "Urdu",        marks: 88, grade: "A+", color: "#f59e0b" },
    { icon: "✏️", name: "English",     marks: 70, grade: "B",  color: "#3b82f6" },
    { icon: "☪️", name: "Islamiat",    marks: 92, grade: "A+", color: "#8b5cf6" },
    { icon: "🗺️", name: "Pak Studies", marks: 78, grade: "A",  color: "#ef4444" },
  ];

  const activities = [
    { text: "Math homework submitted — 9/10",      time: "2h ago",     color: "#16a34a" },
    { text: "Science attendance — Present",         time: "Today 8am",  color: "#1565C0" },
    { text: "Urdu exam result — 88/100",            time: "Yesterday",  color: "#f59e0b" },
    { text: "Islamiat quiz — A+",                   time: "2 days ago", color: "#8b5cf6" },
    { text: "Fee paid for June 2026",               time: "3 days ago", color: "#ef4444" },
  ];

  const Sidebar = () => (
    <div style={{ width: "220px", background: "#1E3A5F", flexShrink: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", border: "3px solid #F5A623", overflow: "hidden", position: "relative", margin: "0 auto 8px" }}>
          <Image src="/admin.jpg.jpeg" alt="Student" fill style={{ objectFit: "cover", objectPosition: "top" }} />
        </div>
        <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700 }}>{name}</div>
        <div style={{ color: "#F5A623", fontSize: "11px" }}>Class 10-A | Roll: 001</div>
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
          <Link key={i} href={l.href} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: l.href === "/dashboard/profile" ? "#fff" : "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "13px", background: l.href === "/dashboard/profile" ? "rgba(255,255,255,0.12)" : "transparent", borderLeft: l.href === "/dashboard/profile" ? "3px solid #F5A623" : "3px solid transparent" }}>
            <span>{l.icon}</span><span>{l.label}</span>
          </Link>
        ))}
      </nav>
      <button onClick={() => { localStorage.removeItem("isLoggedIn"); router.push("/"); }}
        style={{ margin: "12px", background: "#dc2626", border: "none", color: "#fff", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px", fontWeight: 700 }}>
        🚪 Logout
      </button>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, background: "#f8f9fa" }}>
        <header style={{ background: "#fff", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h1 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F", margin: 0 }}>👤 Student Profile</h1>
          <Link href="/dashboard" style={{ color: "#1565C0", fontSize: "13px", textDecoration: "none", fontWeight: 600 }}>← Dashboard</Link>
        </header>
        <div style={{ padding: "24px" }}>

          {/* Profile Card */}
          <div style={{ background: "#fff", borderRadius: "16px", padding: "28px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "28px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ width: 100, height: 100, borderRadius: "50%", border: "4px solid #F5A623", overflow: "hidden", position: "relative", flexShrink: 0 }}>
              <Image src="/admin.jpg.jpeg" alt={name} fill style={{ objectFit: "cover", objectPosition: "top" }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "#1E3A5F", marginBottom: "4px" }}>{name}</div>
              <div style={{ color: "#F5A623", fontSize: "13px", fontWeight: 600, marginBottom: "12px" }}>System Administrator</div>
              <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
                {[
                  { l: "Roll No", v: "001" }, { l: "Class", v: "10-A" },
                  { l: "Section", v: "A" },   { l: "Session", v: "2025-26" },
                ].map((d, i) => (
                  <div key={i}>
                    <div style={{ fontSize: "11px", color: "#aaa", textTransform: "uppercase" }}>{d.l}</div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#1E3A5F" }}>{d.v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "13px", fontWeight: 700, padding: "8px 18px", borderRadius: "20px" }}>✅ Active</div>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "20px" }}>
            {[
              { icon: "📅", label: "Attendance", val: "92%",   color: "#16a34a", bg: "#f0fdf4" },
              { icon: "📝", label: "Avg Marks",  val: "80/100",color: "#1565C0", bg: "#eff6ff" },
              { icon: "🏆", label: "Grade",      val: "A",     color: "#f59e0b", bg: "#fffbeb" },
              { icon: "🎯", label: "Class Rank", val: "3rd",   color: "#8b5cf6", bg: "#f5f3ff" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "12px", padding: "18px", display: "flex", alignItems: "center", gap: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "10px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: "11px", color: "#888" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "20px" }}>
            {/* Subject Progress */}
            <div style={{ background: "#fff", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "16px" }}>📚 Subject Progress</h3>
              {subjects.map((s, i) => (
                <div key={i} style={{ marginBottom: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 500 }}>{s.icon} {s.name}</span>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: s.color }}>{s.marks}/100 · {s.grade}</span>
                  </div>
                  <div style={{ background: "#f3f4f6", borderRadius: "4px", height: "7px" }}>
                    <div style={{ width: `${s.marks}%`, height: "7px", borderRadius: "4px", background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
            {/* Recent Activity */}
            <div style={{ background: "#fff", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", marginBottom: "16px" }}>⚡ Recent Activity</h3>
              {activities.map((a, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, flexShrink: 0, marginTop: 5 }} />
                  <div>
                    <div style={{ fontSize: "12px", color: "#333" }}>{a.text}</div>
                    <div style={{ fontSize: "11px", color: "#aaa" }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}