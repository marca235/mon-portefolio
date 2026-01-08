import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { name: "HTML", level: "Avancé" },
    { name: "CSS", level: "Avancé" },
    { name: "JavaScript", level: "Intermédiaire" },
    { name: "React.js", level: "Intermédiaire" },
    { name: "Node.js", level: "Intermédiaire" },
    { name: "MySQL", level: "Intermédiaire" },
    { name: "NestJS", level: "Avancé" },
    { name: "PHP", level: "Intermédiaire" },
    { name: "ExpresseJS", level: "Intermédiaire" },
    { name: "Boostrap", level: "Intermédiaire" },

  ];

  return (
    <section className="skills-section" id="skills">
      <motion.div
        className="skills-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="skills-title">
          Mes <span>Compétences</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card"
              whileHover={{ scale: 1.05 }}
            >
              <h4>{skill.name}</h4>
              <p>{skill.level}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
