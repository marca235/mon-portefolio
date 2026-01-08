import { motion } from "framer-motion";
import aboutImage from "../assets/Marco1.jpeg"; // mete chemen foto ou isit la

export default function About() {
  return (
    <section className="about-section" id="about">
      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-text">
          <h2 className="about-title">
            À propos <span>de moi</span>
          </h2>

          <p className="about-description">
            Je m'appelle Saintilma Marc-Richard, développeur Fullstack et étudiant passionné par le web. 
            Je conçois des applications modernes, performantes et sécurisées qui façonnent le futur numérique.
          </p>

          <div className="about-skills">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
            <span>API REST</span>
            <span>Fullstack</span>
          </div>
        </div>

        <motion.div
          className="about-image-container"
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px #00ff88" }}
        >
          <img src={aboutImage} alt="Saintilma Marc-Richard" className="about-image" />
        </motion.div>
      </motion.div>
    </section>
  );
}
