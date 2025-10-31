import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "CampusConnect – Appointment Scheduler",
      desc: "Full-stack role-based platform for students, professors, and admins to manage academic bookings, availability, approvals, and email notifications. Prevents double bookings and integrates Mailtrap.",
      img: "/images/campusconnect.png",
      tech: ["React", "Node", "Express", "MongoDB", "JWT", "Mailtrap"],
      github: "https://github.com/omair3/campusConnect.git",
      live: "https://campusconnectapp.netlify.app/", 
    },
    {
      title: "TellTims Bot",
      desc: "Puppeteer automation that fills Tim Hortons survey and returns coupon code automatically. Handles all form inputs, dropdowns, and validations for faster completion.",
      img: "/images/telltims.png",
      tech: ["Node.js", "Express", "Puppeteer", "HTML/CSS"],
      github: "https://github.com/omair3/telltimsBot.git",
    },
    {
      title: "Food Label Analyzer",
      desc: "OCR-based AI app that analyzes ingredient labels, cross-references Open Food Facts, and provides Gemini-powered explanations for flagged ingredients.",
      img: "/images/foodlabel.jpg",
      tech: ["Node", "EJS", "Tailwind", "APIs", "OCR"],
      github: "https://github.com/omair3/Food-Label-Analyzer.git",
    },
    {
      title: "TTC Web Messaging Platform (WIP)",
      desc: "Messaging/notification tool for transit-like use cases. Features scalable Node backend, real-time updates, and clean admin UI. Currently building core modules.",
      img: "/images/ttc.png",
      tech: ["React", "Node", "MongoDB"],
      github: "https://github.com/omair3",
      status: "Currently building",
    },
  ];

  return (
    <div className="page">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">Projects</h1>
        <p className="section-sub">
          A self-driven developer who learns by doing — each project sharpened my skills in creating efficient, human-centered web applications.
        </p>
      </motion.div>

      <div
        style={{
          marginTop: "2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {projects.map((p) => (
          <motion.div
            key={p.title}
            className="glass"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{
              padding: "1.5rem",
              borderRadius: "1.4rem",
              background: "rgba(15,23,42,0.55)",
              border: "1px solid rgba(148,163,184,0.15)",
            }}
          >
            <img
              src={p.img}
              alt={p.title}
              style={{
                width: "100%",
                borderRadius: "1rem",
                height: "160px",
                objectFit: "cover",
                marginBottom: "1rem",
              }}
            />
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.4rem" }}>{p.title}</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
              {p.desc}
            </p>

            {/* Tech tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.8rem" }}>
              {p.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "0.75rem",
                    background: "rgba(148,163,184,0.1)",
                    borderRadius: "999px",
                    padding: "0.25rem 0.6rem",
                    color: "#94a3b8",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "0.9rem",
              }}
            >
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    color: "#007aff",
                    fontSize: "0.85rem",
                    textDecoration: "none",
                  }}
                >
                  <Github size={16} /> GitHub
                </a>
              )}

              
              {p.live ? (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    background: "rgba(0,122,255,0.15)",
                    color: "#007aff",
                    padding: "0.25rem 0.7rem",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                  }}
                >
                  <ExternalLink size={14} /> Live
                </a>
              ) : p.status ? (
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#94a3b8",
                    background: "rgba(255,255,255,0.05)",
                    padding: "0.25rem 0.7rem",
                    borderRadius: "999px",
                  }}
                >
                  {p.status}
                </span>
              ) : null}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
