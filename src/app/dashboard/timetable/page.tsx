"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const periods = [
  { time: "08:00 - 08:45", label: "Period 1" },
  { time: "08:45 - 09:30", label: "Period 2" },
  { time: "09:30 - 10:15", label: "Period 3" },
  { time: "10:15 - 10:30", label: "Break" },
  { time: "10:30 - 11:15", label: "Period 4" },
  { time: "11:15 - 12:00", label: "Period 5" },
  { time: "12:00 - 12:45", label: "Period 6" },
  { time: "12:45 - 01:15", label: "Lunch" },
  { time: "01:15 - 02:00", label: "Period 7" },
];

const schedule: Record<string, Record<string, { sub: string; teacher: string; room: string; color: string }>> = {
  "Period 1": {
    Monday:    { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
    Tuesday:   { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
    Wednesday: { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
    Thursday:  { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
    Friday:    { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
    Saturday:  { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
  },
  "Period 2": {
    Monday:    { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
    Tuesday:   { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
    Wednesday: { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
    Thursday:  { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
    Friday:    { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
    Saturday:  { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
  },
  "Period 3": {
    Monday:    { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
    Tuesday:   { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
    Wednesday: { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
    Thursday:  { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
    Friday:    { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
    Saturday:  { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
  },
  "Period 4": {
    Monday:    { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
    Tuesday:   { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
    Wednesday: { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
    Thursday:  { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
    Friday:    { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
    Saturday:  { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
  },
  "Period 5": {
    Monday:    { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
    Tuesday:   { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
    Wednesday: { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
    Thursday:  { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
    Friday:    { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
    Saturday:  { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
  },
  "Period 6": {
    Monday:    { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
    Tuesday:   { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
    Wednesday: { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
    Thursday:  { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
    Friday:    { sub: "Urdu",        teacher: "Ms. Nadia", room: "R-104", color: "#f59e0b" },
    Saturday:  { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
  },
  "Period 7": {
    Monday:    { sub: "Mathematics", teacher: "Mr. Ali",   room: "R-101", color: "#6366f1" },
    Tuesday:   { sub: "Science",     teacher: "Ms. Sara",  room: "Lab-1", color: "#10b981" },
    Wednesday: { sub: "English",     teacher: "Mr. Khan",  room: "R-103", color: "#3b82f6" },
    Thursday:  { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
    Friday:    { sub: "Islamiat",    teacher: "Mr. Qasim", room: "R-105", color: "#8b5cf6" },
    Saturday:  { sub: "Pak Studies", teacher: "Ms. Hina",  room: "R-106", color: "#ef4444" },
  },
};

export default function TimetablePage() {
  const router = useRouter();
  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) router.push("/login");
  }, [router]);

  const today = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay() - 1] || "Monday";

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
            <Link key={i} href={l.href} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: l.href === "/dashboard/timetable" ? "#fff" : "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "13px", background: l.href === "/dashboard/timetable" ? "rgba(255,255,255,0.12)" : "transparent", borderLeft: l.href === "/dashboard/timetable" ? "3px solid #F5A623" : "3px solid transparent" }}>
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
      <div style={{ flex: 1, background: "#f8f9fa", overflow: "auto" }}>
        <header style={{ background: "#fff", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div>
            <h1 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F", margin: 0 }}>📅 Weekly Timetable</h1>
            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Class 10-A · Session 2025-26</p>
          </div>
          <div style={{ background: "#e3f2fd", color: "#1565C0", fontSize: "12px", fontWeight: 700, padding: "6px 14px", borderRadius: "20px" }}>
            Today: {today}
          </div>
        </header>
        <div style={{ padding: "20px", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "900px" }}>
            <thead>
              <tr>
                <th style={{ padding: "12px", background: "#1E3A5F", color: "#fff", fontSize: "12px", width: "120px" }}>Time</th>
                {days.map((d, i) => (
                  <th key={i} style={{ padding: "12px", background: d === today ? "#1565C0" : "#1E3A5F", color: "#fff", fontSize: "12px", borderRight: "1px solid rgba(255,255,255,0.1)" }}>
                    {d}{d === today && <div style={{ fontSize: "10px", color: "#F5A623" }}>Today</div>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.map((p, pi) => {
                const isBreak = p.label === "Break" || p.label === "Lunch";
                return (
                  <tr key={pi}>
                    <td style={{ padding: "10px 12px", background: isBreak ? "#fef9c3" : "#fff", borderBottom: "1px solid #f3f4f6" }}>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: "#1E3A5F" }}>{p.label}</div>
                      <div style={{ fontSize: "10px", color: "#888" }}>{p.time}</div>
                    </td>
                    {days.map((d, di) => {
                      if (isBreak) return (
                        <td key={di} style={{ padding: "10px", background: "#fef9c3", borderBottom: "1px solid #f3f4f6", textAlign: "center" }}>
                          <span style={{ fontSize: "12px", color: "#854d0e", fontWeight: 600 }}>{p.label === "Break" ? "☕ Break" : "🍽️ Lunch"}</span>
                        </td>
                      );
                      const cell = schedule[p.label]?.[d];
                      return (
                        <td key={di} style={{ padding: "8px", background: d === today ? "#f0f9ff" : "#fff", borderBottom: "1px solid #f3f4f6", borderRight: "1px solid #f3f4f6" }}>
                          {cell && (
                            <div style={{ background: cell.color + "15", borderLeft: `3px solid ${cell.color}`, borderRadius: "6px", padding: "6px 8px" }}>
                              <div style={{ fontSize: "12px", fontWeight: 700, color: cell.color }}>{cell.sub}</div>
                              <div style={{ fontSize: "10px", color: "#888" }}>{cell.teacher}</div>
                              <div style={{ fontSize: "10px", color: "#aaa" }}>🚪 {cell.room}</div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}