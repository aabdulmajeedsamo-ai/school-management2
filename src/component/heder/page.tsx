import Link from "next/link";

export default function Header() {
  return (
    <>
      {/* Announcement Bar */}
      <div
        style={{
          background: "#1565C0",
          height: "38px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            whiteSpace: "nowrap",
            animation: "marquee 28s linear infinite",
            display: "inline-block",
            fontSize: "13px",
            color: "#fff",
            paddingLeft: "100%",
          }}
        >
          Admissions Open for Class 1 to 8 &nbsp;|&nbsp;
          New Academic Session starts from 1st April 2026 &nbsp;|&nbsp;
          Booklist & Academic Calendars are uploaded &nbsp;|&nbsp;
          Block & Detail Syllabus (PG-X) 2026/27 is updated
        </div>
      </div>

      {/* Navbar */}
      <header
        style={{
          background: "#fff",
          padding: "10px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: "50%",
              background: "#1E3A5F",
              border: "3px solid #1565C0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="13" width="24" height="13" rx="1" fill="white" />
              <polygon points="14,2 26,13 2,13" fill="#1565C0" />
              <rect x="11" y="17" width="6" height="9" fill="#F5A623" />
            </svg>
          </div>

          <span
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#1a6e1a",
              textTransform: "uppercase",
            }}
          >
            School App
          </span>
        </div>

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <Link
            href="/"
            style={{
              color: "#1565C0",
              fontWeight: 700,
              textDecoration: "none",
              padding: "8px 18px",
            }}
          >
            Home
          </Link>

          <Link
            href="/about"
            style={{
              color: "#333",
              textDecoration: "none",
              padding: "8px 18px",
            }}
          >
            About
          </Link>

          <Link
            href="/contact"
            style={{
              color: "#333",
              textDecoration: "none",
              padding: "8px 18px",
            }}
          >
            Contact
          </Link>

          <Link
            href="/login"
            style={{
              background: "#1565C0",
              color: "#fff",
              padding: "10px 22px",
              borderRadius: "6px",
              textDecoration: "none",
              marginLeft: "10px",
            }}
          >
            Login
          </Link>
        </nav>
      </header>

      {/* Animation */}
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </>
  );
}