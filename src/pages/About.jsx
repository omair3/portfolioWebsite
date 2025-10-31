import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code2, Laptop, Brain, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="page">
     
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="badge">About Me</p>
        <h1 className="section-title">Developer. Dreamer. Builder.</h1>
        <p className="section-sub">
          I’m <strong>Mohd Omair</strong> — a full-stack developer passionate about creating
          efficient, scalable, and visually clean web applications.  
          I believe in building products that solve real-world problems and elevate user experience.
        </p>
      </motion.div>

      
      <section
        style={{
          marginTop: "3rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.6rem",
        }}
      >
        {/* EXPERIENCE */}
        <motion.div
          className="glass"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ padding: "1.5rem 1.7rem", borderRadius: "1.4rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Briefcase size={20} color="#007aff" />
            <h2 style={{ margin: 0 }}>Experience</h2>
          </div>

          <div className="experience-item" style={{ marginTop: "1.2rem" }}>
            <div className="experience-header">
              <div className="experience-company">Top Dog Leads LLC</div>
              <div className="experience-duration">Sep 2025 – Present</div>
            </div>
            <div className="experience-role">Web Development Intern</div>
            <p className="experience-desc">
              Working on marketing automation tools, integrating APIs, improving dashboards,
              and refining UX for client-facing platforms.
            </p>
          </div>

          <div className="experience-item" style={{ marginTop: "1rem" }}>
            <div className="experience-header">
              <div className="experience-company">Enhance IT Services</div>
              <div className="experience-duration">2021 – 2023</div>
            </div>
            <div className="experience-role">Software Engineer</div>
            <p className="experience-desc">
              Built and deployed full-stack web apps with REST APIs and secure authentication.
              Collaborated with teams to deliver scalable features under tight deadlines.
            </p>
          </div>
        </motion.div>

        
        <motion.div
          className="glass"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ padding: "1.5rem 1.7rem", borderRadius: "1.4rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <GraduationCap size={20} color="#007aff" />
            <h2 style={{ margin: 0 }}>Education</h2>
          </div>

          <div style={{ marginTop: "1.3rem" }}>
            <h3 style={{ marginBottom: "0.2rem" }}>Humber College – Web Development</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>2024 – 2025</p>
          </div>
          <div style={{ marginTop: "1.1rem" }}>
            <h3 style={{ marginBottom: "0.2rem" }}>
              Algoma University – Post Graduate Certificate in IT
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>2023 – 2024</p>
          </div>
          <div style={{ marginTop: "1.1rem" }}>
            <h3 style={{ marginBottom: "0.2rem" }}>
              Osmania University – B.E. (Electronics & Communication Engineering)
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>2016 – 2020</p>
          </div>
        </motion.div>
      </section>

      {/* SKILLS GRID */}
      <section style={{ marginTop: "3rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Code2 size={20} color="#007aff" />
          <h2 style={{ margin: 0 }}>Core Skills</h2>
        </div>

        <div
          style={{
            marginTop: "1.4rem",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)", // three across
            gap: "1.2rem",
          }}
        >
          {[
            {
              icon: <Laptop size={18} color="#007aff" />,
              title: "Frontend",
              skills:
                "React, Next.js, TypeScript, Tailwind CSS, HTML5, CSS3, Responsive Design",
            },
            {
              icon: <Brain size={18} color="#007aff" />,
              title: "Backend",
              skills: "Node.js, Express.js, REST APIs, MongoDB, MySQL",
            },
            {
              icon: <Globe size={18} color="#007aff" />,
              title: "DevOps & Cloud",
              skills: "Azure, AWS, Kubernetes",
            },
            {
              icon: <ShieldIcon />,
              title: "Security & Auth",
              skills: "JWT, OAuth2, bcrypt, HTTPS, Input Validation,OWASP",
            },
            {
              icon: <CpuIcon />,
              title: "AI & Automation",
              skills: "Puppeteer,Selenium,Chatgpt,Cursor",
            },
            {
              icon: <PenIcon />,
              title: "Design & UX",
              skills: "Figma, Wireframing, User Flows, Accessibility",
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              className="glass"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              style={{
                padding: "1.2rem 1.4rem",
                borderRadius: "1rem",
                border: "1px solid rgba(148,163,184,0.15)",
                minHeight: "150px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.4rem",
                }}
              >
                {card.icon}
                <h3 style={{ margin: 0, fontSize: "1.05rem" }}>{card.title}</h3>
              </div>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                }}
              >
                {card.skills}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

     
      <section style={{ marginTop: "3.5rem" }}>
        <h2>Outside of Code</h2>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "1.05rem",
            lineHeight: 1.8,
            marginBottom: "1.3rem",
          }}
        >
          <span style={{ fontSize: "1.5rem" }}>📚🎬🏏🍜🌍</span>  
          A huge fan of books, anime, movies, cricket, and discovering new cuisines
          while traveling. These passions inspire creativity and empathy in how I
          design digital experiences.
        </p>
        <img
          src="/images/interests.png"
          alt="Interests collage"
          style={{
            width: "100%",
            borderRadius: "16px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
          }}
        />
      </section>
    </div>
  );
}

/* Inline icons */
function ShieldIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#007aff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function CpuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#007aff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
      <rect x="9" y="9" width="6" height="6" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#007aff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  );
}
