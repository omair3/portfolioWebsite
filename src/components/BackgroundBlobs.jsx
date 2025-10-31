// src/components/BackgroundBlobs.jsx
import { motion } from "framer-motion";

export default function BackgroundBlobs() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        zIndex: -1,
      }}
    >
      <motion.div
        initial={{ x: -120, y: -180 }}
        animate={{ x: 60, y: -40 }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "reverse" }}
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          background: "radial-gradient(circle, rgba(0,122,255,0.7), rgba(0,0,0,0))",
          filter: "blur(60px)",
          top: 0,
          left: 0,
        }}
      />
      <motion.div
        initial={{ x: 220, y: 380 }}
        animate={{ x: 120, y: 240 }}
        transition={{ duration: 13, repeat: Infinity, repeatType: "reverse" }}
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          background: "radial-gradient(circle, rgba(56,189,248,0.6), rgba(0,0,0,0))",
          filter: "blur(70px)",
          bottom: 40,
          right: 40,
        }}
      />
      <motion.div
        initial={{ x: 420, y: 120 }}
        animate={{ x: 380, y: 50 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        style={{
          position: "absolute",
          width: 240,
          height: 240,
          background: "radial-gradient(circle, rgba(255,255,255,0.15), rgba(0,0,0,0))",
          filter: "blur(60px)",
          top: 120,
          right: 280,
        }}
      />
    </div>
  );
}
