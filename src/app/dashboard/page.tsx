"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const subjects = [
  { id: "maths",       name: "Mathematics", icon: "📐", color: "#6366f1", bg: "#eef2ff" },
  { id: "science",     name: "Science",     icon: "🔬", color: "#10b981", bg: "#ecfdf5" },
  { id: "urdu",        name: "Urdu",        icon: "📖", color: "#f59e0b", bg: "#fffbeb" },
  { id: "english",     name: "English",     icon: "✏️", color: "#3b82f6", bg: "#eff6ff" },
  { id: "islamiat",    name: "Islamiat",    icon: "☪️", color: "#8b5cf6", bg: "#f5f3ff" },
  { id: "pak-studies", name: "Pak Studies", icon: "🗺️", color: "#ef4444", bg: "#fef2f2" },
];

const roleColors: Record<string, string> = {
  admin:     "#1565C0",
  teacher:   "#10b981",
  student:   "#6366f1",
  finance:   "#f59e0b",
  librarian: "#8b5cf6",
};

const roleIcons: Record<string, string> = {
  admin:     "🔐",
  teacher:   "👨‍🏫",
  student:   "🎓",
  finance:   "💳",
  librarian: "📚",
};

export default function DashboardPage() {
  const router = useRouter();
  const [name, setName] = useState("User");
  const [role, setRole] = useState("student");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) router.push("/login");
    const n = localStorage.getItem("userName");
    const r = localStorage.getItem("userRole");
    if (n) setName(n);
    if (r) setRole(r);
  }, [router]);

  function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    router.push("/");
  }

  const roleColor = roleColors[role] || "#1565C0";
  const roleIcon  = roleIcons[role]  || "👤";

  const navLinks = [
    { label: "Home",          href: "/",                        icon: "🏠" },
    { label: "Dashboard",     href: "/dashboard",               icon: "📊" },
    { label: "Profile",       href: "/dashboard/profile",       icon: "👤" },
    { label: "Timetable",     href: "/dashboard/timetable",     icon: "📅" },
    { label: "Fees",          href: "/dashboard/fees",          icon: "💳" },
    { label: "Reports",       href: "/dashboard/reports",       icon: "📈" },
    { label: "Announcements", href: "/dashboard/announcements", icon: "📢" },
  ];

  const notifications = [
    { text: "Exam scheduled on 30 June",  time: "2h ago",  color: "#ef4444" },
    { text: "Fee payment confirmed",       time: "Today",   color: "#16a34a" },
    { text: "New announcement posted",     time: "1d ago",  color: "#1565C0" },
    { text: "Result card available",       time: "2d ago",  color: "#f59e0b" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* ── SIDEBAR ── */}
      <div style={{ width: sidebarOpen ? "240px" : "62px", background: "#1E3A5F", transition: "width 0.3s", flexShrink: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ background: "transparent", border: "none", color: "#fff", fontSize: "22px", padding: "16px", cursor: "pointer", textAlign: "left" }}>
          ☰
        </button>

        {/* Profile */}
        <div style={{ padding: "0 16px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
          <div style={{ width: 66, height: 66, borderRadius: "50%", border: `3px solid ${roleColor}`, overflow: "hidden", position: "relative", margin: "0 auto 10px", background: "#fff" }}>
            <Image src="/admin.jpg.jpeg" alt="User" fill style={{ objectFit: "cover", objectPosition: "top" }} />
          </div>
          {sidebarOpen && (
            <>
              <div style={{ color: "#fff", fontSize: "14px", fontWeight: 700 }}>{name}</div>
              <div style={{ color: roleColor, fontSize: "11px", fontWeight: 600, marginTop: "3px", textTransform: "capitalize" }}>
                {roleIcon} {role}
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", marginTop: "4px" }}>
                Roll No: 001 · Class 10-A
              </div>
            </>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 0" }}>
          {navLinks.map((l, i) => (
            <Link key={i} href={l.href}
              style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", color: "rgba(255,255,255,0.75)", textDecoration: "none", fontSize: "13px" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
              <span style={{ fontSize: "17px", flexShrink: 0 }}>{l.icon}</span>
              {sidebarOpen && <span>{l.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <button onClick={logout}
          style={{ margin: "12px", background: "#dc2626", border: "none", color: "#fff", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px", justifyContent: sidebarOpen ? "flex-start" : "center" }}>
          <span>🚪</span>{sidebarOpen && <span>Logout</span>}
        </button>
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, background: "#f8f9fa", display: "flex", flexDirection: "column" }}>

        {/* Top Navbar */}
        <header style={{ background: "#fff", padding: "12px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div>
            <h1 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F", margin: 0 }}>Dashboard</h1>
            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Welcome back, {name}!</p>
          </div>

          {/* Top Right — Premium Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            
            {/* Search Bar (Visual) */}
            <div style={{ background: "#f1f5f9", borderRadius: "8px", padding: "8px 12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "14px", color: "#94a3b8" }}>🔍</span>
              <input type="text" placeholder="Search..." style={{ border: "none", background: "transparent", outline: "none", fontSize: "13px", color: "#334155", width: "120px" }} />
            </div>

            <div style={{ width: "1px", height: "24px", background: "#e2e8f0" }} />

            {/* Notification Bell */}
            <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setNotifOpen(!notifOpen)}>
              <span style={{ fontSize: "18px", color: "#64748b" }}>🔔</span>
              <span style={{ position: "absolute", top: -2, right: -4, width: 8, height: 8, background: "#ef4444", borderRadius: "50%", border: "2px solid #fff" }} />
              
              {notifOpen && (
                <div style={{ position: "absolute", top: "40px", right: -10, background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px", width: "300px", boxShadow: "0 10px 40px rgba(0,0,0,0.1)", zIndex: 50 }}>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#1e293b", marginBottom: "12px" }}>Notifications</div>
                  {notifications.map((n, i) => (
                    <div key={i} className="hover-lift" style={{ display: "flex", gap: "12px", padding: "12px", background: "#f8fafc", borderRadius: "8px", marginBottom: i < notifications.length - 1 ? "8px" : "0" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: n.color, flexShrink: 0, marginTop: 4 }} />
                      <div>
                        <div style={{ fontSize: "13px", color: "#334155", fontWeight: 500 }}>{n.text}</div>
                        <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Profile Dropdown Area */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", background: "#f8fafc", padding: "4px 12px 4px 4px", borderRadius: "30px", border: "1px solid #e2e8f0" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", overflow: "hidden", position: "relative" }}>
                <Image src="/admin.jpg.jpeg" alt="User" fill style={{ objectFit: "cover", objectPosition: "top" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#1e293b", lineHeight: 1 }}>{name}</span>
                <span style={{ fontSize: "11px", color: "#64748b", textTransform: "capitalize" }}>{role}</span>
              </div>
              <span style={{ fontSize: "10px", color: "#94a3b8", marginLeft: "4px" }}>▼</span>
            </div>

          </div>
        </header>

        <div style={{ padding: "24px", flex: 1 }}>

          {/* Stats Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
            {[
              { icon: "🎓", label: "Total Students", val: "1,240", color: "#6366f1", bg: "#eef2ff" },
              { icon: "👨‍🏫", label: "Teachers",      val: "86",    color: "#10b981", bg: "#ecfdf5" },
              { icon: "📅", label: "Attendance",     val: "98%",   color: "#f59e0b", bg: "#fffbeb" },
              { icon: "📊", label: "Active Classes", val: "24",    color: "#3b82f6", bg: "#eff6ff" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "18px", display: "flex", alignItems: "center", gap: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ width: 48, height: 48, borderRadius: "12px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Access — Profile, Timetable, Fees etc */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "24px" }}>
            {[
              { icon: "👤", label: "My Profile",    href: "/dashboard/profile",       color: "#1565C0", bg: "#eff6ff" },
              { icon: "📅", label: "Timetable",     href: "/dashboard/timetable",     color: "#10b981", bg: "#ecfdf5" },
              { icon: "💳", label: "Fee Status",    href: "/dashboard/fees",          color: "#f59e0b", bg: "#fffbeb" },
              { icon: "📢", label: "Announcements", href: "/dashboard/announcements", color: "#8b5cf6", bg: "#f5f3ff" },
            ].map((q, i) => (
              <Link key={i} href={q.href}
                style={{ background: "#fff", borderRadius: "12px", padding: "16px", display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: `1px solid ${q.color}20` }}>
                <div style={{ width: 40, height: 40, borderRadius: "10px", background: q.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>{q.icon}</div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: q.color }}>{q.label}</span>
              </Link>
            ))}
          </div>

          {/* My Subjects */}
          <div>
            <h2 style={{ fontSize: "17px", fontWeight: 800, color: "#1E3A5F", marginBottom: "4px" }}>My Subjects</h2>
            <p style={{ fontSize: "13px", color: "#888", marginBottom: "16px" }}>Click on any subject to view details</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
              {subjects.map((sub, i) => (
                <div key={i}
                  onClick={() => router.push(`/dashboard/subject/${sub.id}`)}
                  style={{ background: "#fff", borderRadius: "14px", padding: "20px", cursor: "pointer", border: "2px solid transparent", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = sub.color; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "transparent"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}>
                  <div style={{ width: 46, height: 46, borderRadius: "12px", background: sub.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", marginBottom: "12px" }}>
                    {sub.icon}
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: sub.color, marginBottom: "4px" }}>{sub.name}</div>
                  <div style={{ fontSize: "12px", color: "#888", marginBottom: "12px" }}>Click to view details →</div>
                  <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                    {["Attendance", "Marks", "Homework", "Results", "Activities"].map((tag, j) => (
                      <span key={j} style={{ background: sub.bg, color: sub.color, fontSize: "10px", fontWeight: 600, padding: "3px 8px", borderRadius: "10px" }}>{tag}</span>
                    ))}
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