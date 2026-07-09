import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#1E3A5F",
      }}
    >
      <div
        style={{
          padding: "40px 48px",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr",
          gap: "40px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {/* Admin Info */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              border: "3px solid #F5A623",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <Image
              src="/admin.jpeg"
              alt="Ahmed Khan"
              fill
              style={{
                objectFit: "cover",
                objectPosition: "top center",
              }}
            />
          </div>

          <div>
            <div
              style={{
                color: "#fff",
                fontSize: "18px",
                fontWeight: 700,
                marginBottom: "2px",
              }}
            >
              Ahmed Khan
            </div>

            <div
              style={{
                color: "#F5A623",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "12px",
              }}
            >
              System Administrator
            </div>

            <div
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "13px",
                marginBottom: "6px",
              }}
            >
              ✉️ admin@edumanage.edu.pk
            </div>

            <div
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "13px",
                marginBottom: "6px",
              }}
            >
              📞 +92 300 1234567
            </div>

            <div
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "13px",
              }}
            >
              📍 Sindh, Pakistan
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div
            style={{
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              marginBottom: "16px",
              paddingBottom: "8px",
              borderBottom: "2px solid rgba(255,255,255,0.15)",
            }}
          >
            Quick Links
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px 16px",
            }}
          >
            <Link href="/" style={{ color: "#fff", textDecoration: "none" }}>
              Home
            </Link>

            <Link href="/about" style={{ color: "#fff", textDecoration: "none" }}>
              About Us
            </Link>

            <Link href="/contact" style={{ color: "#fff", textDecoration: "none" }}>
              Contact Us
            </Link>

            <Link href="/login" style={{ color: "#fff", textDecoration: "none" }}>
              Login
            </Link>
          </div>
        </div>

        {/* Stay Connected */}
        <div>
          <div
            style={{
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              marginBottom: "16px",
              paddingBottom: "8px",
              borderBottom: "2px solid rgba(255,255,255,0.15)",
            }}
          >
            Stay Connected
          </div>

          <p style={{ color: "rgba(255,255,255,.7)" }}>
            📧 admin@edumanage.edu.pk
          </p>

          <p style={{ color: "rgba(255,255,255,.7)" }}>
            📞 +92 300 1234567
          </p>

          <p style={{ color: "rgba(255,255,255,.7)" }}>
            📍 Sindh, Pakistan
          </p>
        </div>
      </div>

      <div
        style={{
          padding: "14px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            color: "rgba(255,255,255,.5)",
            fontSize: "13px",
          }}
        >
          © 2025 EduManage School System. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}