"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const subjectData: Record<string, { name: string; icon: string; color: string; bg: string }> = {
    "maths": { name: "Mathematics", icon: "📐", color: "#6366f1", bg: "#eef2ff" },
    "science": { name: "Science", icon: "🔬", color: "#10b981", bg: "#ecfdf5" },
    "urdu": { name: "Urdu", icon: "📖", color: "#f59e0b", bg: "#fffbeb" },
    "english": { name: "English", icon: "✏️", color: "#3b82f6", bg: "#eff6ff" },
    "islamiat": { name: "Islamiat", icon: "☪️", color: "#8b5cf6", bg: "#f5f3ff" },
    "pak-studies": { name: "Pak Studies", icon: "🗺️", color: "#ef4444", bg: "#fef2f2" },
};

const tabs = ["Attendance", "Marks", "Homework", "Results", "Activities"];

export default function SubjectPage() {
    const { id } = useParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("Attendance");
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const sub = subjectData[id as string] || { name: "Subject", icon: "📚", color: "#1565C0", bg: "#eff6ff" };

    return (
        <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>

            {/* SIDEBAR */}
            <div style={{ width: sidebarOpen ? "220px" : "56px", background: "#1E3A5F", transition: "width 0.3s", flexShrink: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <button onClick={() => setSidebarOpen(!sidebarOpen)}
                    style={{ background: "transparent", border: "none", color: "#fff", fontSize: "22px", padding: "16px", cursor: "pointer", textAlign: "left" }}>
                    ☰
                </button>

                {/* Profile */}
                <div style={{ padding: "0 14px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ width: 60, height: 60, borderRadius: "50%", border: "3px solid #F5A623", overflow: "hidden", position: "relative", margin: "0 auto 8px" }}>
                        <Image src="/admin.jpeg" alt="Student" fill style={{ objectFit: "cover", objectPosition: "top" }} />
                    </div>
                    {sidebarOpen && (
                        <div style={{ textAlign: "center" }}>
                            <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700 }}>Abdul Majeed</div>
                            <div style={{ color: "#F5A623", fontSize: "11px" }}>Class 10-A | Roll: 001</div>
                        </div>
                    )}
                </div>

                {/* Subject Links */}
                <nav style={{ flex: 1, padding: "10px 0" }}>
                    {[
                        { id: "maths", icon: "📐", name: "Mathematics" },
                        { id: "science", icon: "🔬", name: "Science" },
                        { id: "urdu", icon: "📖", name: "Urdu" },
                        { id: "english", icon: "✏️", name: "English" },
                        { id: "islamiat", icon: "☪️", name: "Islamiat" },
                        { id: "pak-studies", icon: "🗺️", name: "Pak Studies" },
                    ].map((s, i) => (
                        <div key={i}
                            onClick={() => router.push(`/dashboard/subject/${s.id}`)}
                            style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 14px", cursor: "pointer", background: id === s.id ? "rgba(255,255,255,0.15)" : "transparent", borderLeft: id === s.id ? "3px solid #F5A623" : "3px solid transparent", color: id === s.id ? "#fff" : "rgba(255,255,255,0.7)", fontSize: "13px" }}>
                            <span style={{ fontSize: "16px", flexShrink: 0 }}>{s.icon}</span>
                            {sidebarOpen && <span>{s.name}</span>}
                        </div>
                    ))}
                </nav>

                {/* Back to Dashboard */}
                <div style={{ padding: "12px" }}>
                    <button onClick={() => router.push("/dashboard")}
                        style={{ width: "100%", background: "#F5A623", border: "none", color: "#1E3A5F", borderRadius: "7px", padding: "9px", cursor: "pointer", fontSize: "12px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", justifyContent: sidebarOpen ? "flex-start" : "center" }}>
                        <span>◀</span>
                        {sidebarOpen && <span>Back to Dashboard</span>}
                    </button>
                </div>
            </div>

            {/* MAIN */}
            <div style={{ flex: 1, background: "#f8f9fa" }}>

                {/* Header */}
                <header style={{ background: "#fff", padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ width: 40, height: 40, borderRadius: "10px", background: sub.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                            {sub.icon}
                        </div>
                        <div>
                            <h1 style={{ fontSize: "17px", fontWeight: 800, color: sub.color, margin: 0 }}>{sub.name}</h1>
                            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Subject Detail Page</p>
                        </div>
                    </div>
                    <Link href="/dashboard" style={{ color: "#1565C0", fontSize: "13px", textDecoration: "none", fontWeight: 600 }}>
                        ← Dashboard
                    </Link>
                </header>

                <div style={{ padding: "24px" }}>

                    {/* Subject Banner */}
                    <div style={{ background: `linear-gradient(135deg, ${sub.color} 0%, ${sub.color}99 100%)`, borderRadius: "14px", padding: "24px 28px", marginBottom: "24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div>
                            <div style={{ fontSize: "32px", marginBottom: "8px" }}>{sub.icon}</div>
                            <h2 style={{ color: "#fff", fontSize: "22px", fontWeight: 900, margin: "0 0 4px" }}>{sub.name}</h2>
                            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", margin: 0 }}>Class 10-A · Session 2025-26 · Abdul Majeed</p>
                        </div>
                        <div style={{ display: "flex", gap: "16px" }}>
                            {[
                                { label: "Attendance", val: "92%" },
                                { label: "Avg Marks", val: "78/100" },
                                { label: "Grade", val: "A" },
                            ].map((s, i) => (
                                <div key={i} style={{ background: "rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 16px", textAlign: "center" }}>
                                    <div style={{ color: "#fff", fontSize: "18px", fontWeight: 800 }}>{s.val}</div>
                                    <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "11px" }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 5 Feature Tabs */}
                    <div style={{ display: "flex", gap: "8px", marginBottom: "20px", background: "#fff", padding: "6px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                        {tabs.map((tab, i) => (
                            <button key={i} onClick={() => setActiveTab(tab)}
                                style={{ flex: 1, padding: "10px", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: 700, background: activeTab === tab ? sub.color : "transparent", color: activeTab === tab ? "#fff" : "#888" }}>
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div style={{ background: "#fff", borderRadius: "14px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>

                        {/* ATTENDANCE */}
                        {activeTab === "Attendance" && (
                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#1E3A5F", marginBottom: "16px" }}>📅 Attendance Record</h3>
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
                                    {[
                                        { label: "Total Classes", val: "120", color: "#1565C0" },
                                        { label: "Present", val: "110", color: "#16a34a" },
                                        { label: "Absent", val: "10", color: "#dc2626" },
                                    ].map((s, i) => (
                                        <div key={i} style={{ background: "#f8f9fa", borderRadius: "10px", padding: "16px", textAlign: "center" }}>
                                            <div style={{ fontSize: "28px", fontWeight: 800, color: s.color }}>{s.val}</div>
                                            <div style={{ fontSize: "12px", color: "#888" }}>{s.label}</div>
                                        </div>
                                    ))}
                                </div>
                                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                    <thead>
                                        <tr style={{ background: "#f3f4f6" }}>
                                            {["Date", "Day", "Status", "Remarks"].map((h, i) => (
                                                <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontSize: "12px", color: "#888", fontWeight: 600 }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { date: "20 Jun 2026", day: "Saturday", status: "Present", remark: "On time" },
                                            { date: "19 Jun 2026", day: "Friday", status: "Present", remark: "On time" },
                                            { date: "18 Jun 2026", day: "Thursday", status: "Absent", remark: "Sick leave" },
                                            { date: "17 Jun 2026", day: "Wednesday", status: "Present", remark: "On time" },
                                            { date: "16 Jun 2026", day: "Tuesday", status: "Present", remark: "Late" },
                                        ].map((r, i) => (
                                            <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
                                                <td style={{ padding: "10px 14px", fontSize: "13px" }}>{r.date}</td>
                                                <td style={{ padding: "10px 14px", fontSize: "13px", color: "#888" }}>{r.day}</td>
                                                <td style={{ padding: "10px 14px" }}>
                                                    <span style={{ background: r.status === "Present" ? "#f0fdf4" : "#fef2f2", color: r.status === "Present" ? "#16a34a" : "#dc2626", fontSize: "12px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px" }}>
                                                        {r.status}
                                                    </span>
                                                </td>
                                                <td style={{ padding: "10px 14px", fontSize: "13px", color: "#888" }}>{r.remark}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* MARKS */}
                        {activeTab === "Marks" && (
                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#1E3A5F", marginBottom: "16px" }}>📝 Marks Record</h3>
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
                                    {[
                                        { label: "Total Marks", val: "500", color: "#1565C0" },
                                        { label: "Obtained", val: "421", color: "#16a34a" },
                                        { label: "Percentage", val: "84%", color: "#f59e0b" },
                                        { label: "Grade", val: "A", color: "#8b5cf6" },
                                    ].map((s, i) => (
                                        <div key={i} style={{ background: "#f8f9fa", borderRadius: "10px", padding: "16px", textAlign: "center" }}>
                                            <div style={{ fontSize: "26px", fontWeight: 800, color: s.color }}>{s.val}</div>
                                            <div style={{ fontSize: "12px", color: "#888" }}>{s.label}</div>
                                        </div>
                                    ))}
                                </div>
                                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                    <thead>
                                        <tr style={{ background: "#f3f4f6" }}>
                                            {["Exam Type", "Total", "Obtained", "Grade", "Status"].map((h, i) => (
                                                <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontSize: "12px", color: "#888", fontWeight: 600 }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { type: "1st Term", total: 100, obtained: 82, grade: "A", status: "Pass" },
                                            { type: "2nd Term", total: 100, obtained: 78, grade: "B+", status: "Pass" },
                                            { type: "Mid Term", total: 100, obtained: 88, grade: "A+", status: "Pass" },
                                            { type: "Final Exam", total: 100, obtained: 91, grade: "A+", status: "Pass" },
                                            { type: "Practical", total: 100, obtained: 82, grade: "A", status: "Pass" },
                                        ].map((r, i) => (
                                            <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
                                                <td style={{ padding: "10px 14px", fontSize: "13px", fontWeight: 600 }}>{r.type}</td>
                                                <td style={{ padding: "10px 14px", fontSize: "13px" }}>{r.total}</td>
                                                <td style={{ padding: "10px 14px", fontSize: "13px", fontWeight: 700, color: "#16a34a" }}>{r.obtained}</td>
                                                <td style={{ padding: "10px 14px" }}>
                                                    <span style={{ background: "#eef2ff", color: "#6366f1", fontSize: "12px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px" }}>{r.grade}</span>
                                                </td>
                                                <td style={{ padding: "10px 14px" }}>
                                                    <span style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "12px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px" }}>{r.status}</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* HOMEWORK */}
                        {activeTab === "Homework" && (
                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#1E3A5F", marginBottom: "16px" }}>📚 Homework Record</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                    {[
                                        { title: "Chapter 5 Exercise", due: "25 Jun 2026", status: "Pending", marks: "-" },
                                        { title: "Practice Problems 1-20", due: "20 Jun 2026", status: "Submitted", marks: "9/10" },
                                        { title: "Formula Sheet", due: "15 Jun 2026", status: "Submitted", marks: "10/10" },
                                        { title: "Chapter 4 Review", due: "10 Jun 2026", status: "Submitted", marks: "8/10" },
                                        { title: "Quiz Preparation", due: "5 Jun 2026", status: "Missing", marks: "0/10" },
                                    ].map((hw, i) => (
                                        <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", background: "#f8f9fa", borderRadius: "10px", border: "1px solid #e5e7eb" }}>
                                            <div>
                                                <div style={{ fontSize: "14px", fontWeight: 600, color: "#1E3A5F", marginBottom: "2px" }}>{hw.title}</div>
                                                <div style={{ fontSize: "12px", color: "#888" }}>Due: {hw.due}</div>
                                            </div>
                                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                                <span style={{ fontSize: "13px", fontWeight: 700, color: "#555" }}>{hw.marks}</span>
                                                <span style={{
                                                    background: hw.status === "Submitted" ? "#f0fdf4" : hw.status === "Pending" ? "#fffbeb" : "#fef2f2",
                                                    color: hw.status === "Submitted" ? "#16a34a" : hw.status === "Pending" ? "#f59e0b" : "#dc2626",
                                                    fontSize: "12px", fontWeight: 700, padding: "4px 12px", borderRadius: "20px"
                                                }}>
                                                    {hw.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* RESULTS */}
                        {activeTab === "Results" && (
                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#1E3A5F", marginBottom: "16px" }}>🏆 Results Summary</h3>
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
                                    {[
                                        { term: "1st Term Result", marks: "82/100", grade: "A", status: "Pass", rank: "5th" },
                                        { term: "2nd Term Result", marks: "78/100", grade: "B+", status: "Pass", rank: "7th" },
                                        { term: "Mid Term Result", marks: "88/100", grade: "A+", status: "Pass", rank: "3rd" },
                                        { term: "Final Result", marks: "91/100", grade: "A+", status: "Pass", rank: "2nd" },
                                    ].map((r, i) => (
                                        <div key={i} style={{ background: "#f8f9fa", borderRadius: "12px", padding: "20px", border: "1px solid #e5e7eb" }}>
                                            <div style={{ fontSize: "14px", fontWeight: 700, color: "#1E3A5F", marginBottom: "12px" }}>{r.term}</div>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                                                <span style={{ fontSize: "13px", color: "#888" }}>Marks:</span>
                                                <span style={{ fontSize: "13px", fontWeight: 700, color: "#16a34a" }}>{r.marks}</span>
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                                                <span style={{ fontSize: "13px", color: "#888" }}>Grade:</span>
                                                <span style={{ background: "#eef2ff", color: "#6366f1", fontSize: "12px", fontWeight: 700, padding: "2px 10px", borderRadius: "10px" }}>{r.grade}</span>
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                                                <span style={{ fontSize: "13px", color: "#888" }}>Class Rank:</span>
                                                <span style={{ fontSize: "13px", fontWeight: 700, color: "#f59e0b" }}>{r.rank}</span>
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                                <span style={{ fontSize: "13px", color: "#888" }}>Status:</span>
                                                <span style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "12px", fontWeight: 700, padding: "2px 10px", borderRadius: "10px" }}>{r.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ACTIVITIES */}
                        {activeTab === "Activities" && (
                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#1E3A5F", marginBottom: "16px" }}>⚡ Class Activities</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                    {[
                                        { title: "Science Fair Project", date: "22 Jun 2026", type: "Project", score: "95/100", status: "Completed" },
                                        { title: "Group Presentation", date: "18 Jun 2026", type: "Presentation", score: "88/100", status: "Completed" },
                                        { title: "Lab Experiment Report", date: "14 Jun 2026", type: "Lab Work", score: "90/100", status: "Completed" },
                                        { title: "Chapter Quiz", date: "10 Jun 2026", type: "Quiz", score: "85/100", status: "Completed" },
                                        { title: "Class Participation", date: "Ongoing", type: "Participation", score: "A+", status: "Active" },
                                    ].map((a, i) => (
                                        <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", background: "#f8f9fa", borderRadius: "10px", border: "1px solid #e5e7eb" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                                <div style={{ width: 36, height: 36, borderRadius: "8px", background: sub.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>
                                                    {sub.icon}
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#1E3A5F" }}>{a.title}</div>
                                                    <div style={{ fontSize: "12px", color: "#888" }}>{a.type} · {a.date}</div>
                                                </div>
                                            </div>
                                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                                <span style={{ fontSize: "13px", fontWeight: 700, color: sub.color }}>{a.score}</span>
                                                <span style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "12px", fontWeight: 700, padding: "4px 12px", borderRadius: "20px" }}>
                                                    {a.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}