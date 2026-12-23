
const skills = [
  "Python",
  "Java",
  "C",
  "HTML",
  "CSS",
  "AI",
  "SQL",
  "React JS",
];

function Skills() {
  return (
    <section id="skills" className="dashboard-section">
      <div className="section-heading">
        <p>WHAT I'M LEARNING</p>
        <h2>Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span>✦</span>
            <h3>{skill}</h3>
            <p>Beginner</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
