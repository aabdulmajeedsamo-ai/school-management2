"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function FeesPage() {
  const router = useRouter();
  const [showReceipt, setShowReceipt] = useState(false);
  const [selectedFee, setSelectedFee] = useState<{month:string;amount:string;status:string;date:string;method:string}|null>(null);

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) router.push("/login");
  }, [router]);

  const fees = [
    { month: "July 2025",      amount: "5,500", status: "Paid",    date: "01 Jul 2025", method: "Bank Transfer" },
    { month: "August 2025",    amount: "5,500", status: "Paid",    date: "02 Aug 2025", method: "Cash" },
    { month: "September 2025", amount: "5,500", status: "Paid",    date: "01 Sep 2025", method: "Online" },
    { month: "October 2025",   amount: "5,500", status: "Paid",    date: "03 Oct 2025", method: "Bank Transfer" },
    { month: "November 2025",  amount: "5,500", status: "Paid",    date: "01 Nov 2025", method: "Cash" },
    { month: "December 2025",  amount: "5,500", status: "Paid",    date: "02 Dec 2025", method: "Online" },
    { month: "January 2026",   amount: "5,500", status: "Paid",    date: "01 Jan 2026", method: "Bank Transfer" },
    { month: "February 2026",  amount: "5,500", status: "Paid",    date: "03 Feb 2026", method: "Cash" },
    { month: "March 2026",     amount: "5,500", status: "Paid",    date: "02 Mar 2026", method: "Online" },
    { month: "April 2026",     amount: "5,500", status: "Paid",    date: "01 Apr 2026", method: "Bank Transfer" },
    { month: "May 2026",       amount: "5,500", status: "Paid",    date: "02 May 2026", method: "Cash" },
    { month: "June 2026",      amount: "5,500", status: "Pending", date: "-",           method: "-" },
  ];

  const paid = fees.filter(f => f.status === "Paid").length;

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>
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
            <Link key={i} href={l.href} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 16px", color: l.href === "/dashboard/fees" ? "#fff" : "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "13px", background: l.href === "/dashboard/fees" ? "rgba(255,255,255,0.12)" : "transparent", borderLeft: l.href === "/dashboard/fees" ? "3px solid #F5A623" : "3px solid transparent" }}>
              <span>{l.icon}</span><span>{l.label}</span>
            </Link>
          ))}
        </nav>
        <button onClick={() => { localStorage.removeItem("isLoggedIn"); router.push("/"); }}
          style={{ margin: "12px", background: "#dc2626", border: "none", color: "#fff", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px", fontWeight: 700 }}>
          🚪 Logout
        </button>
      </div>
      <div style={{ flex: 1, background: "#f8f9fa" }}>
        <header style={{ background: "#fff", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div>
            <h1 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F", margin: 0 }}>💳 Fee Management</h1>
            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Session 2025-26</p>
          </div>
          <button onClick={() => window.print()} style={{ background: "#1565C0", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
            🖨️ Print
          </button>
        </header>
        <div style={{ padding: "24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "14px", marginBottom: "24px" }}>
            {[
              { icon: "💰", label: "Annual Fee",  val: "Rs. 66,000",              color: "#1565C0", bg: "#eff6ff" },
              { icon: "✅", label: "Paid",        val: `${paid}/12`,              color: "#16a34a", bg: "#f0fdf4" },
              { icon: "⏳", label: "Pending",     val: `${12-paid} month`,        color: "#f59e0b", bg: "#fffbeb" },
              { icon: "💳", label: "Total Paid",  val: `Rs. ${(paid*5500).toLocaleString()}`, color: "#8b5cf6", bg: "#f5f3ff" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "12px", padding: "18px", display: "flex", alignItems: "center", gap: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "10px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: "11px", color: "#888" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: "#fff", borderRadius: "14px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #f3f4f6" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E3A5F", margin: 0 }}>Fee History 2025-26</h3>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Month","Amount","Paid Date","Method","Status","Receipt"].map((h,i) => (
                    <th key={i} style={{ padding: "11px 16px", textAlign: "left", fontSize: "12px", color: "#888", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fees.map((f, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f8f9fa" }}>
                    <td style={{ padding: "12px 16px", fontSize: "13px", fontWeight: 600, color: "#1E3A5F" }}>{f.month}</td>
                    <td style={{ padding: "12px 16px", fontSize: "13px", fontWeight: 700 }}>Rs. {f.amount}</td>
                    <td style={{ padding: "12px 16px", fontSize: "12px", color: "#888" }}>{f.date}</td>
                    <td style={{ padding: "12px 16px", fontSize: "12px", color: "#888" }}>{f.method}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ background: f.status === "Paid" ? "#f0fdf4" : "#fef9c3", color: f.status === "Paid" ? "#16a34a" : "#854d0e", fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px" }}>
                        {f.status === "Paid" ? "✅ Paid" : "⏳ Pending"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      {f.status === "Paid" ? (
                        <button onClick={() => { setSelectedFee(f); setShowReceipt(true); }}
                          style={{ background: "#eff6ff", color: "#1565C0", border: "none", borderRadius: "6px", padding: "5px 12px", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>
                          🧾 View
                        </button>
                      ) : (
                        <button style={{ background: "#F5A623", color: "#1E3A5F", border: "none", borderRadius: "6px", padding: "5px 12px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>
                          💳 Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showReceipt && selectedFee && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "#fff", borderRadius: "16px", padding: "32px", width: "360px" }}>
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <div style={{ fontSize: "36px" }}>🧾</div>
              <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#1E3A5F" }}>Fee Receipt</h3>
            </div>
            {[
              { l: "Student", v: "Abdul Majeed" },
              { l: "Month",   v: selectedFee.month },
              { l: "Amount",  v: `Rs. ${selectedFee.amount}` },
              { l: "Date",    v: selectedFee.date },
              { l: "Method",  v: selectedFee.method },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f3f4f6" }}>
                <span style={{ fontSize: "13px", color: "#888" }}>{r.l}</span>
                <span style={{ fontSize: "13px", fontWeight: 600 }}>{r.v}</span>
              </div>
            ))}
            <div style={{ marginTop: "14px", background: "#f0fdf4", borderRadius: "8px", padding: "10px", textAlign: "center", color: "#16a34a", fontSize: "13px", fontWeight: 700 }}>✅ Payment Confirmed</div>
            <button onClick={() => setShowReceipt(false)} style={{ width: "100%", marginTop: "12px", background: "#1565C0", color: "#fff", border: "none", borderRadius: "8px", padding: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}