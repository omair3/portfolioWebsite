import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-main">
        © {new Date().getFullYear()} Mohd Omair — Web Dev · AI · Automation
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.2rem",
          marginBottom: "1rem",
        }}
      >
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
      <small style={{ fontSize: "0.95rem" }}>
        Built with React, Vite, and a lot of ☕️
      </small>
    </footer>
  );
}
