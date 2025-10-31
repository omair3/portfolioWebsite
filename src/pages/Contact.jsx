import { motion } from "framer-motion";

export default function Contact() {
  
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const subject = e.target.subject.value.trim();
    const message = e.target.message.value.trim();

    if (!name || !email || !subject || !message) {
      alert("Please fill out all fields before sending.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (message.length < 10) {
      alert("Message should be at least 10 characters long.");
      return;
    }

    alert("Form not connected yet — please email me directly at mohdomair3@outlook.com");
  };

  return (
    <div
      className="page"
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", maxWidth: "650px" }}
      >
        <h1 className="section-title">Let’s build something</h1>
        <p className="section-sub" style={{ fontSize: "1.05rem" }}>
          Let’s turn your idea into something real — whether it’s a web app, dashboard,
          or automation tool, I’ll help bring it to life.
        </p>
      </motion.div>

      
      <motion.form
        onSubmit={handleSubmit}
        className="contact-form"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          marginTop: "2.5rem",
          width: "100%",
          maxWidth: "560px",
          background: "rgba(15, 23, 42, 0.6)",
          border: "1px solid rgba(148,163,184,0.2)",
          borderRadius: "1.6rem",
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          padding: "2rem 2.2rem",
          backdropFilter: "blur(12px)",
          display: "flex",
          flexDirection: "column",
          gap: "1.2rem",
        }}
      >
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Name</span>
            <input name="name" type="text" required style={inputStyle} />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Email</span>
            <input name="email" type="email" required style={inputStyle} />
          </label>
        </div>

        
        <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Subject</span>
          <input name="subject" type="text" required style={inputStyle} />
        </label>

        
        <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Message</span>
          <textarea
            name="message"
            rows="4"
            required
            style={{ ...inputStyle, resize: "none", minHeight: "120px" }}
          ></textarea>
        </label>

        <button
          type="submit"
          style={{
            marginTop: "0.6rem",
            width: "100%",
            background: "#007aff",
            border: "none",
            borderRadius: "999px",
            padding: "0.9rem",
            fontSize: "1rem",
            fontWeight: 600,
            color: "#fff",
            cursor: "pointer",
            transition: "background 0.25s, transform 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#1a84ff")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#007aff")}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Send message →
        </button>
      </motion.form>
    </div>
  );
}

const inputStyle = {
  background: "rgba(2,6,23,0.5)",
  border: "1px solid rgba(148,163,184,0.25)",
  borderRadius: "0.8rem",
  padding: "0.8rem 1rem",
  color: "#fff",
  fontSize: "0.95rem",
  fontFamily: "Inter, sans-serif",
  transition: "all 0.25s",
  outline: "none",
};
