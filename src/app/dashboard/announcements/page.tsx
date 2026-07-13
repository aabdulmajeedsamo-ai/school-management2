"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function AnnouncementsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) router.push("/login");
  }, [router]);

  const announcements = [
    { id: 1, title: "Annual Exam Schedule 2026",       category: "Exam",    date: "25 Jun 2026", priority: "High",   icon: "📝", color: "#ef4444", desc: "Annual examinations will begin from 1st July 2026. Students must bring their admit cards." },
    { id: 2, title: "Fee Submission Last Date",        category: "Fee",     date: "23 Jun 2026", priority: "High",   icon: "💳", color: "#f59e0b", desc: "Last date for June 2026 fee submission is 30th June 2026. Late fee Rs. 200 after due date." },
    { id: 3, title: "Summer Vacation Notice",          category: "Holiday", date: "20 Jun 2026", priority: "Medium", icon: "🌞", color: "#10b981", desc: "Summer vacations will start from 15th July 2026. School reopens 1st September 2026." },
    { id: 4, title: "Sports Day Event",                category: "Event",   date: "18 Jun 2026", priority: "Medium", icon: "🏅", color: "#3b82f6", desc: "Annual Sports Day on 10th July 2026. Register with class teacher by 5th July." },
    { id: 5, title: "Parent Teacher Meeting",          category: "Meeting", date: "15 Jun 2026", priority: "High",   icon: "👨‍👩‍👧", color: "#8b5cf6", desc: "PTM scheduled for 28th June 2026. All parents requested to attend 9am to 1pm." },
    { id: 6, title: "New Books Available",             category: "General", date: "12 Jun 2026", priority: "Low",    icon: "📚", color: "#6366f1", desc: "New textbooks for session 2026-27 available in school library." },
    { id: 7, title: "School Closure — Public Holiday", category: "Holiday", date: "10 Jun 2026", priority: "Medium", icon: "🎉", color: "#10b981", desc: "School closed on 25th June 2026 on account of public holiday." },
    { id: 8, title: "Computer Lab Schedule Update",    category: "General", date: "8 Jun 2026",  priority: "Low",    icon: "💻", color: "#6366f1", desc: "Class 10 computer lab sessions now Monday and Wednesday 10am-11am." },
  ];

  const categories = ["All", "Exam", "Fee", "Holiday", "Event", "Meeting", "General"];
  const filtered = filter === "All" ? announcements : announcements.filter(a => a.category === filter);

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
                color: l.href === "/dashboard/announcements" ? "#fff" : "rgba(255,255,255,0.65)",
                background: l.href === "/dashboard/announcements" ? "rgba(255,255,255,0.12)" : "transparent",
                borderLeft: l.href === "/dashboard/announcements" ? "3px solid #F5A623" : "3px solid transparent"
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
            <h1 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F", margin: 0 }}>📢 Announcements Board</h1>
            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Latest school news and updates</p>
          </div>
          <div style={{ background: "#fef9c3", color: "#854d0e", fontSize: "12px", fontWeight: 700, padding: "6px 14px", borderRadius: "20px" }}>
            🔔 {announcements.filter(a => a.priority === "High").length} Important
          </div>
        </header>

        <div style={{ padding: "24px" }}>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
            {categories.map((c, i) => (
              <button key={i} onClick={() => setFilter(c)}
                style={{ padding: "7px 16px", border: "1.5px solid", borderColor: filter === c ? "#1565C0" : "#e5e7eb", borderRadius: "20px", fontSize: "12px", fontWeight: 600, cursor: "pointer", background: filter === c ? "#1565C0" : "#fff", color: filter === c ? "#fff" : "#888" }}>
                {c} {c !== "All" && `(${announcements.filter(a => a.category === c).length})`}
              </button>
            ))}
          </div>

          {/* Announcements List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {filtered.map((a) => (
              <div key={a.id} style={{ background: "#fff", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", borderLeft: `4px solid ${a.color}` }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "10px", background: a.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>
                    {a.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px", flexWrap: "wrap" }}>
                      <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", margin: 0 }}>{a.title}</h3>
                      <span style={{ background: a.color + "20", color: a.color, fontSize: "11px", fontWeight: 700, padding: "2px 10px", borderRadius: "10px" }}>{a.category}</span>
                      {a.priority === "High" && (
                        <span style={{ background: "#fef2f2", color: "#dc2626", fontSize: "11px", fontWeight: 700, padding: "2px 10px", borderRadius: "10px" }}>🔴 Important</span>
                      )}
                    </div>
                    <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.7, margin: "0 0 8px" }}>{a.desc}</p>
                    <div style={{ fontSize: "12px", color: "#aaa" }}>📅 {a.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "48px", color: "#888" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
              <div style={{ fontSize: "16px", fontWeight: 600 }}>No announcements found</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}