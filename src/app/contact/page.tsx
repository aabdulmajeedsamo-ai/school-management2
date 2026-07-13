"use client";
import Header from "@/component/heder/page";
import Footer from "@/component/footer/page";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate API call for now
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Header />

      {/* Hero Header */}
      <div style={{
        background: "linear-gradient(135deg, #1E3A5F 0%, #1565C0 100%)",
        padding: "60px 20px",
        textAlign: "center",
        color: "#fff"
      }}>
        <h1 style={{ fontSize: "38px", fontWeight: 900, marginBottom: "12px", letterSpacing: "-1px" }}>
          Get in Touch
        </h1>
        <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.9)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.6 }}>
          Have questions about EduManage? We're here to help. Reach out to our support team or send us a direct message below.
        </p>
      </div>

      <main style={{ maxWidth: "1000px", margin: "-40px auto 80px", padding: "0 20px", position: "relative", zIndex: 10 }}>
        
        <div style={{
          background: "#fff",
          borderRadius: "24px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}>
          {/* We'll use a responsive flex layout that wraps on smaller screens if we had media queries, but inline styles are fine for now */}
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            
            {/* Contact Info Panel */}
            <div style={{
              flex: "1 1 350px",
              background: "#1E3A5F",
              padding: "48px 40px",
              color: "#fff"
            }}>
              <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "32px" }}>Contact Information</h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "12px", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>📍</div>
                  <div>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "4px" }}>Our Location</h3>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.5 }}>123 Education Boulevard,<br/>Knowledge City, Sindh,<br/>Pakistan</p>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "12px", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>📞</div>
                  <div>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "4px" }}>Phone Number</h3>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.5 }}>+92-42-99220061<br/>+92 300 1234567</p>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "12px", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>✉️</div>
                  <div>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "4px" }}>Email Address</h3>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.5 }}>admin@edumanage.edu.pk<br/>support@edumanage.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Panel */}
            <div style={{ flex: "2 1 450px", padding: "48px 40px" }}>
              <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#1e293b", marginBottom: "8px" }}>Send us a Message</h2>
              <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "32px" }}>Fill out the form below and our team will get back to you shortly.</p>
              
              {status === "success" ? (
                <div style={{ padding: "24px", background: "#ecfdf5", border: "1px solid #10b981", borderRadius: "12px", color: "#065f46", textAlign: "center" }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>✅</div>
                  <div style={{ fontWeight: 700, marginBottom: "4px" }}>Message Sent!</div>
                  <div style={{ fontSize: "14px" }}>Thank you for reaching out. We will contact you soon.</div>
                  <button onClick={() => setStatus("idle")} style={{ marginTop: "16px", padding: "8px 16px", background: "transparent", border: "1px solid #065f46", color: "#065f46", borderRadius: "6px", cursor: "pointer" }}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ display: "flex", gap: "20px" }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>Your Name</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" style={inputStyle} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>Email Address</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" style={inputStyle} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>Subject</label>
                    <input type="text" name="subject" required value={formData.subject} onChange={handleChange} placeholder="How can we help?" style={inputStyle} />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>Message</label>
                    <textarea name="message" required value={formData.message} onChange={handleChange} placeholder="Write your message here..." rows={4} style={{ ...inputStyle, resize: "vertical" }} />
                  </div>

                  <button type="submit" disabled={status === "loading"} className="btn-primary" style={{
                    padding: "14px", borderRadius: "10px", border: "none", fontSize: "15px", fontWeight: 700,
                    marginTop: "8px", cursor: status === "loading" ? "wait" : "pointer", opacity: status === "loading" ? 0.7 : 1
                  }}>
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "12px 16px", borderRadius: "10px", border: "1px solid #cbd5e1",
  background: "#f8fafc", color: "#1e293b", fontSize: "14px", outline: "none", transition: "all 0.2s"
};
