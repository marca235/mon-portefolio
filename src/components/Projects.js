import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
  {
    title: "Mini Banque API",
    description: "API REST pour la gestion des comptes et transactions.",
    progress: 80,
    tech: ["Node.js", "NestJS", "MySQL"],
    link: "https://github.com/marca235/projetFinalnestjs"
  },
  {
    title: "Portfolio React",
    description: "Portfolio personnel avec design Matrix et dark mode.",
    progress: 80,
    tech: ["React", "CSS", "Framer Motion"],
    link: "https://github.com/marca235/portfolio-react"
  },
  {
    title: "Bibliothèque Numérique",
    description: "Gestion des livres, catégories et emprunts.",
    progress: 90,
    tech: ["React", "Bootstrap", "API REST"],
    link: "https://github.com/marca235/biblioteque-Numerique.git"
  }
];


  return (
    <section className="projects-section" id="projects">
      <motion.div
        className="projects-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="projects-title">
          Mes <span>Projets</span>
        </h2>

        <div className="projects-grid">
  {projects.map((project, index) => (
    <motion.div
      key={index}
      className="project-card"
      whileHover={{ scale: 1.05 }}
    >
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="project-tech">
        {project.tech.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>

      <div className="project-progress">
        <div className="progress-info">
          <span>{project.progress}%</span>
        </div>
        <div className="progress-bg">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            whileInView={{ width: `${project.progress}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      {/* ===== BOUTON VOIR PLUS ===== */}
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="voir-plus-btn"
        whileHover={{ scale: 1.05, boxShadow: "0 0 15px #00ff88" }}
      >
        Voir plus
      </motion.a>
    </motion.div>
  ))}
</div>

      </motion.div>
    </section>
  );
}
