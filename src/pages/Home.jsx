import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="page" style={{ position: "relative" }}>
      <section className="hero-grid" style={{ marginTop: "1rem" }}>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="badge" style={{ fontSize: "1.1rem" }}>
            🎉 Welcome to my profile
          </span>
          <h1 className="section-title" style={{ marginTop: "1rem" }}>
            Crafting web experiences that feel fast, clean, and intentional.
          </h1>
          <p className="section-sub">
            Full-stack developer based in Toronto — into Web, AI and Security.  
            I build applications that make life simpler and smarter.
          </p>
          <p style={{ marginTop: "0.8rem", color: "var(--muted)" }}>
            🔭 <strong>Currently building:</strong> TTC web messaging platform
          </p>
        </motion.div>

        
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginTop: "3rem", 
          }}
        >
         <img
  src="/images/profile.jpg"
  alt="Mohd Omair"
  style={{
    width: "260px",
    height: "260px",
    borderRadius: "1rem",      
    objectFit: "cover",
    objectPosition: "center top",
    border: "3px solid rgba(255,255,255,0.25)",
    boxShadow: "0 0 35px rgba(0,122,255,0.3)",
  }}
/>



          <h2 style={{ margin: "1rem 0 0.3rem", fontSize: "1.3rem" }}>
            Mohd Omair — Full Stack Developer
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "1rem" }}>
            💻 Serial Coder · Startup & Tech Enthusiast
          </p>

          
          <div style={{ display: "flex", gap: "1.2rem", marginTop: "1.1rem" }}>
            <a href="https://github.com/omair3" target="_blank" rel="noreferrer">
              <Github size={24} color="#fff" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohd-omair-947b78139/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={24} color="#fff" />
            </a>
            <a href="mailto:mohdomair3@outlook.com">
              <Mail size={24} color="#fff" />
            </a>
          </div>

          
          <div style={{ marginTop: "1.7rem" }}>
            <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>Focus</p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.7rem",
                marginTop: "0.4rem",
                justifyContent: "center",
              }}
            >
              <span className="tag">Artificial Intelligence</span>
              <span className="tag">Business</span>
              <span className="tag">Software Development</span>
              <span className="tag">Cybersecurity</span>
            </div>
          </div>
        </motion.div>
      </section>

      
      <section style={{ marginTop: "4rem" }}>
        <h2 className="section-title" style={{ fontSize: "1.7rem" }}>
          Featured Projects
        </h2>
        <p className="section-sub">
          Real, practical builds — Admin-facing, student-facing, automation-heavy applications.
        </p>

        <div
          className="projects-grid"
          style={{ gridTemplateColumns: "repeat(4,1fr)" }}
        >
          {[
            {
              title: "CampusConnect",
              desc: "Role-based appointment scheduler for students, professors and admins with email notifications and calendar views.",
              img: "/images/campusconnect.png",
              link: "https://github.com/omair3/campusConnect.git",
            },
            {
              title: "TellTims Bot",
              desc: "Automates Tim Hortons feedback survey using Puppeteer to generate real coupon codes.",
              img: "/images/telltims.png",
              link: "https://github.com/omair3/telltimsBot.git",
            },
            {
              title: "Food Label Analyzer",
              desc: "OCR + AI + Open Food Facts to analyze ingredients and explain potential health risks.",
              img: "/images/foodlabel.jpg",
              link: "https://github.com/omair3/Food-Label-Analyzer.git",
            },
            {
              title: "TTC Messaging Platform (WIP)",
              desc: "Real-time communication system with notifications and clean admin UI.",
              img: "/images/ttc.png",
              link: "https://github.com/omair3",
            },
          ].map((p) => (
            <div key={p.title} className="project-card">
              <img src={p.img} alt={p.title} />
              <h3>{p.title}</h3>
              <p style={{ fontSize: "0.95rem", color: "var(--muted)" }}>
                {p.desc}
              </p>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{
                  fontSize: "0.8rem",
                  marginTop: "0.6rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <Github size={16} color="#fff" /> GitHub
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
