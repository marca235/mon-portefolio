import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-section"
     id="hero">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <h1 className="hero-title">
          Saintilma <span>Marc-Richard</span>
        </h1>

        <h2 className="hero-subtitle">
          Développeur <span>Fullstack</span> • Étudiant
        </h2>

        <p className="hero-text">
          Je conçois des applications web modernes, performantes et sécurisées
          qui façonnent le futur numérique.
        </p>

        <div className="hero-tags">
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>API REST</span>
          <span>Fullstack</span>
        </div>
      </motion.div>
    </section>
  );
}
