import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 3rem",
        backdropFilter: "blur(12px)",
        background: "rgba(2,6,23,0.65)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* LOGO */}
      <div
        onClick={() => navigate("/")}
        style={{
          fontWeight: 700,
          fontSize: "1.2rem",
          letterSpacing: "-0.02em",
          color: "#fff",
          cursor: "pointer",
          transition: "color 0.3s ease, transform 0.2s ease",
        }}
        onMouseOver={(e) => (e.currentTarget.style.color = "#007aff")}
        onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
        onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        omair.dev
      </div>

      {/* NAV LINKS */}
      <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {["Home", "About", "Projects", "Contact"].map((t) => (
          <NavLink
            key={t}
            to={t === "Home" ? "/" : `/${t.toLowerCase()}`}
            style={({ isActive }) => ({
              position: "relative",
              color: isActive ? "#fff" : "rgba(226,232,240,0.85)",
              fontWeight: 500,
              fontSize: "0.95rem",
              textDecoration: "none",
              padding: "0.4rem 0.8rem",
              borderRadius: "0.7rem",
              transition: "all 0.25s ease",
            })}
            className="nav-link"
          >
            {t}
          </NavLink>
        ))}
      </nav>

      {/* SAY HI BUTTON */}
      <a
        href="mailto:mohdomair3@outlook.com"
        style={{
          background: "#007aff",
          color: "#fff",
          padding: "0.65rem 1.4rem",
          borderRadius: "999px",
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          fontSize: "0.9rem",
          transition: "background 0.25s, transform 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#1a84ff")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#007aff")}
        onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        👋 Say Hi
      </a>
    </header>
  );
}
