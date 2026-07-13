import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "linear-gradient(to bottom, #0f172a 0%, #1e293b 100%)", position: "relative" }}>
      {/* Top Border Accent */}
      <div style={{ height: "4px", background: "linear-gradient(90deg, #3b82f6 0%, #10b981 100%)" }} />

      {/* Footer Main */}
      <div style={{
        padding: "60px 48px",
        display: "grid",
        gridTemplateColumns: "1.5fr 1fr 1fr",
        gap: "40px",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>

        {/* Admin Info */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
          <div style={{
            width: 86, height: 86,
            borderRadius: "24px",
            border: "2px solid rgba(255,255,255,0.1)",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
            boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
            background: "#fff"
          }}>
            <Image
              src="/admin.jpg.jpeg"
              alt="Ahmed Khan"
              fill
              style={{ objectFit: "cover", objectPosition: "top center" }}
            />
          </div>
          <div>
            <div style={{ color: "#fff", fontSize: "20px", fontWeight: 800, marginBottom: "4px", letterSpacing: "-0.5px" }}>
              Abdul Majeed Samo
            </div>
            <div style={{ color: "#3b82f6", fontSize: "14px", fontWeight: 600, marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              System Administrator
            </div>
            <div className="hover-scale" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "16px" }}>✉️</span> admin@edumanage.edu.pk
            </div>
            <div className="hover-scale" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "16px" }}>📞</span> +92 300 1234567
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", marginTop: "12px" }}>
              <span style={{ fontSize: "16px" }}>📍</span> Sindh, Pakistan
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div style={{
            color: "#fff", fontSize: "18px", fontWeight: 700,
            marginBottom: "20px", paddingBottom: "12px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            letterSpacing: "-0.5px"
          }}>
            Quick Links
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px" }}>
            {[
              { l: "Home", h: "/" },
              { l: "Privacy Policy", h: "/" },
              { l: "About Us", h: "/about" },
              { l: "Terms", h: "/" },
              { l: "Contact Us", h: "/contact" },
              { l: "Support", h: "/" },
            ].map((link, i) => (
              <Link key={i} href={link.h} className="nav-link" style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-block",
                padding: "2px 0",
              }}>
                {link.l}
              </Link>
            ))}
          </div>
        </div>

        {/* Stay Connected */}
        <div>
          <div style={{
            color: "#fff", fontSize: "18px", fontWeight: 700,
            marginBottom: "20px", paddingBottom: "12px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            letterSpacing: "-0.5px"
          }}>
            Stay Connected
          </div>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
            {[
              { bg: "linear-gradient(135deg, #1877f2 0%, #0c5cbf 100%)", label: "f" },
              { bg: "linear-gradient(135deg, #1da1f2 0%, #0d84cf 100%)", label: "𝕏" },
              { bg: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", label: "ig" },
              { bg: "linear-gradient(135deg, #ff0000 0%, #cc0000 100%)", label: "▶" },
            ].map((s, i) => (
              <div key={i} className="hover-lift" style={{
                width: 44, height: 44,
                borderRadius: "12px",
                background: s.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: "16px", fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
              }}>
                {s.label}
              </div>
            ))}
          </div>

          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: 1.6 }}>
            <strong style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>EduManage School System</strong><br />
            Empowering Education Through Technology
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={{ padding: "20px 48px", textAlign: "center", background: "rgba(0,0,0,0.2)" }}>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", fontWeight: 500 }}>
          © 2026 EduManage School System. All rights reserved.
        </div>
      </div>
    </footer>
  );
}