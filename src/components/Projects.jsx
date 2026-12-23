
const projects = [
  {
    title: "AI-Powered Notes Summarizer",
    description:
      "A tool that summarizes study notes, extracts important keywords and supports PDF uploads.",
    technologies: "Python, Streamlit, Scikit-learn",
    github: "https://github.com/BhawaniYerraboina/ai-notes-summarizer",
    status: "Completed",
  },
  {
    title: "False News Detection",
    description:
      "A machine learning project focused on identifying potentially misleading or false news.",
    technologies: "Python, Machine Learning",
    status: "In Progress",
  },
  {
    title: "Student Profile Dashboard",
    description:
      "A personal student dashboard displaying academic details, skills, projects and certifications.",
    technologies: "React JS, JavaScript, CSS",
    github: "https://github.com/BhawaniYerraboina/my-react-project",
    status: "Completed",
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

            <p className="project-status">
              Status: {project.status}
            </p>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
