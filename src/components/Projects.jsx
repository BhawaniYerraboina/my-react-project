
const projects = [
  {
    title: "AI-Powered Notes Summarizer",
    description:
      "A tool that summarizes study notes, extracts important keywords and supports PDF uploads.",
    technologies: "Python, Streamlit, Scikit-learn",
  },
  {
    title: "False News Detection",
    description:
      "A machine learning project focused on identifying potentially misleading or false news.",
    technologies: "Python, Machine Learning",
  },
  {
    title: "Student Profile Dashboard",
    description:
      "A personal student dashboard displaying academic details, skills, projects and certifications.",
    technologies: "React JS, JavaScript, CSS",
  },
];

function Projects() {
  return (
    <section id="projects" className="dashboard-section">
      <div className="section-heading">
        <p>MY PRACTICAL WORK</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-number">
              PROJECT 0{index + 1}
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="technology-label">
              {project.technologies}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
