"use client";
import Header from "@/component/heder/page";
import Footer from "@/component/footer/page";
import { useState } from "react";
import { useRouter } from "next/navigation";

const roles = [
  { id: "admin",     name: "Administrator", icon: "🛡️", desc: "Full system control",       color: "#1565C0", bg: "#eff6ff" },
  { id: "teacher",   name: "Teacher",       icon: "👨‍🏫", desc: "Manage classes & grades", color: "#10b981", bg: "#ecfdf5" },
  { id: "student",   name: "Student",       icon: "🎓", desc: "View results & timetable",color: "#6366f1", bg: "#eef2ff" },
  { id: "finance",   name: "Finance",       icon: "💳", desc: "Manage fee collection",   color: "#f59e0b", bg: "#fffbeb" },
  { id: "library",   name: "Librarian",     icon: "📚", desc: "Library & book records",  color: "#8b5cf6", bg: "#f5f3ff" },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<typeof roles[0] | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API authentication
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", selectedRole?.id || "student");
      localStorage.setItem("userName", selectedRole?.id === "admin" ? "Abdul Majeed" : "Test User");
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 20px" }}>
        
        {/* Step 1: Role Selection */}
        {!selectedRole && (
          <div style={{ width: "100%", maxWidth: "900px" }}>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <h1 style={{ fontSize: "36px", fontWeight: 900, color: "#1e293b", letterSpacing: "-1px", marginBottom: "8px" }}>
                Select Your Role
              </h1>
              <p style={{ color: "#64748b", fontSize: "16px" }}>Choose your department to access the appropriate portal.</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
              {roles.map((r, i) => (
                <div key={i} onClick={() => setSelectedRole(r)} className="hover-lift" style={{
                  background: "#fff",
                  borderRadius: "20px",
                  padding: "32px 24px",
                  textAlign: "center",
                  cursor: "pointer",
                  border: "1px solid rgba(0,0,0,0.05)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: "20px", background: r.bg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "32px", margin: "0 auto 20px",
                    boxShadow: `0 8px 16px ${r.color}20`
                  }}>
                    {r.icon}
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#1e293b", marginBottom: "6px" }}>{r.name}</h3>
                  <p style={{ fontSize: "14px", color: "#64748b" }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Login Form */}
        {selectedRole && (
          <div className="hover-lift" style={{
            background: "#fff", borderRadius: "24px", padding: "48px",
            width: "100%", maxWidth: "480px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)",
            border: "1px solid rgba(0,0,0,0.05)",
            position: "relative"
          }}>
            
            <button onClick={() => setSelectedRole(null)} style={{
              position: "absolute", top: "24px", left: "24px",
              background: "#f1f5f9", border: "none", color: "#475569",
              width: 36, height: 36, borderRadius: "50%",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px", transition: "background 0.2s"
            }} onMouseEnter={e => e.currentTarget.style.background = "#e2e8f0"} onMouseLeave={e => e.currentTarget.style.background = "#f1f5f9"}>
              ←
            </button>

            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{
                width: 64, height: 64, borderRadius: "16px", background: selectedRole.bg,
                margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "28px", boxShadow: `0 8px 16px ${selectedRole.color}30`
              }}>
                {selectedRole.icon}
              </div>
              <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#1e293b", letterSpacing: "-0.5px", marginBottom: "8px" }}>
                {selectedRole.name} Login
              </h1>
              <p style={{ color: "#64748b", fontSize: "15px" }}>
                Sign in to your {selectedRole.name.toLowerCase()} portal.
              </p>
            </div>

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#475569", marginBottom: "8px" }}>
                  Email Address
                </label>
                <input 
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder={`${selectedRole.id}@edumanage.edu.pk`}
                  style={{
                    width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #cbd5e1",
                    background: "#f8fafc", color: "#1e293b", fontSize: "15px", outline: "none", transition: "all 0.2s"
                  }}
                  onFocus={(e) => { e.target.style.border = `1px solid ${selectedRole.color}`; e.target.style.background = "#fff"; e.target.style.boxShadow = `0 0 0 4px ${selectedRole.color}20`; }}
                  onBlur={(e) => { e.target.style.border = "1px solid #cbd5e1"; e.target.style.background = "#f8fafc"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#475569" }}>Password</label>
                  <a href="#" style={{ fontSize: "13px", color: selectedRole.color, fontWeight: 600 }}>Forgot password?</a>
                </div>
                <input 
                  type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #cbd5e1",
                    background: "#f8fafc", color: "#1e293b", fontSize: "15px", outline: "none", transition: "all 0.2s"
                  }}
                  onFocus={(e) => { e.target.style.border = `1px solid ${selectedRole.color}`; e.target.style.background = "#fff"; e.target.style.boxShadow = `0 0 0 4px ${selectedRole.color}20`; }}
                  onBlur={(e) => { e.target.style.border = "1px solid #cbd5e1"; e.target.style.background = "#f8fafc"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <button type="submit" disabled={loading} style={{
                width: "100%", padding: "14px", borderRadius: "12px", border: "none",
                fontSize: "16px", fontWeight: 700, color: "#fff", background: selectedRole.color,
                marginTop: "12px", cursor: loading ? "wait" : "pointer", opacity: loading ? 0.7 : 1,
                boxShadow: `0 4px 12px ${selectedRole.color}40`, transition: "all 0.3s"
              }} onMouseEnter={e => !loading && (e.currentTarget.style.transform = "translateY(-2px)")} onMouseLeave={e => !loading && (e.currentTarget.style.transform = "translateY(0)")}>
                {loading ? "Authenticating..." : "Sign In"}
              </button>
            </form>

          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}