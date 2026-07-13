"use client";
import Header from "@/component/heder/page";
import Footer from "@/component/footer/page";
import Image from "next/image";

export default function About() {
  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Header />

      {/* Hero Header */}
      <div style={{
        background: "linear-gradient(135deg, #1E3A5F 0%, #1565C0 100%)",
        padding: "80px 20px",
        textAlign: "center",
        color: "#fff"
      }}>
        <h1 style={{ fontSize: "42px", fontWeight: 900, marginBottom: "16px", letterSpacing: "-1px" }}>
          About EduManage
        </h1>
        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.9)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
          Empowering education through technology. Discover our journey, our mission, and the team dedicated to transforming school management.
        </p>
      </div>

      <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "60px 20px" }}>
        
        {/* Mission & Vision */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px", marginBottom: "60px" }}>
          
          <div className="hover-lift" style={{ background: "#fff", padding: "40px", borderRadius: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
            <div style={{ width: 64, height: 64, borderRadius: "16px", background: "rgba(59, 130, 246, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", marginBottom: "24px" }}>
              🎯
            </div>
            <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#1e293b", marginBottom: "16px" }}>Our Mission</h2>
            <p style={{ color: "#64748b", lineHeight: 1.7, fontSize: "15px" }}>
              To provide a seamless, intuitive, and comprehensive digital platform that bridges the gap between administrators, teachers, students, and parents, fostering an environment of collaborative learning and efficient administration.
            </p>
          </div>

          <div className="hover-lift" style={{ background: "#fff", padding: "40px", borderRadius: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
            <div style={{ width: 64, height: 64, borderRadius: "16px", background: "rgba(16, 185, 129, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", marginBottom: "24px" }}>
              👁️
            </div>
            <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#1e293b", marginBottom: "16px" }}>Our Vision</h2>
            <p style={{ color: "#64748b", lineHeight: 1.7, fontSize: "15px" }}>
              To become the global standard for educational technology, empowering every educational institution with smart data insights, automated workflows, and secure communication channels.
            </p>
          </div>

        </div>

        {/* History/Story */}
        <div style={{ background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" }}>
          <div style={{ position: "relative", height: "300px", width: "100%" }}>
            <Image src="/school.png.jfif" alt="Our Campus" fill style={{ objectFit: "cover" }} />
          </div>
          <div style={{ padding: "40px 48px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#1e293b", marginBottom: "20px" }}>The EduManage Story</h2>
            <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
              Founded in 2020 by a group of passionate educators and technologists, EduManage was born out of a simple realization: schools were spending too much time on paperwork and not enough time on education.
            </p>
            <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: "16px" }}>
              Today, our platform serves over 500 institutions globally. We continuously evolve our tools based on direct feedback from the teachers and administrators who use them daily, ensuring that our software remains a solution, not an obstacle.
            </p>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}