
import React from "react";
import "./App.css";

function App() {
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

  const certifications = [
    {
      name: "Operating Systems Basics",
      provider: "Cisco Networking Academy",
      link: "https://www.netacad.com/courses/operating-systems-basics?courseLang=en-US",
    },
    {
      name: "Linux Unhatched",
      provider: "Cisco Networking Academy",
      link: "https://www.netacad.com/courses/linux-unhatched?courseLang=en-US",
    },
    {
      name: "Exploratory Data Analysis",
      provider: "Accenture",
      link: "https://www.futureskillsprime.in/course/exploratory-data-analysis/",
    },
    {
      name: "Acquiring Data",
      provider: "Accenture",
      link: "https://www.futureskillsprime.in/artificial-intelligence-and-machine-learning/acquiring-data/",
    },
    {
      name: "Data Processing and Visualisation",
      provider: "Accenture",
      link: "https://www.futureskillsprime.in/course/data-processing-and-visualisation/",
    },
  ];

  const interests = [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Development",
    "Problem Solving",
    "Learning New Technologies",
  ];

  const contactDetails = {
    email: "ybhawani007@gmail.com",
    github: "https://github.com/BhawaniYerraboina",
    linkedin: "https://linkedin.com/in/bhawani-yerraboina",
  };

  const navigateTo = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-circle">BY</div>
          <h2>My Dashboard</h2>
        </div>

        <nav className="sidebar-nav">
          <button onClick={() => navigateTo("home")}>⌂ Dashboard</button>
          <button onClick={() => navigateTo("profile")}>♙ My Profile</button>
          <button onClick={() => navigateTo("education")}>▤ Education</button>
          <button onClick={() => navigateTo("skills")}>✧ Skills</button>
          <button onClick={() => navigateTo("projects")}>▣ Projects</button>
          <button onClick={() => navigateTo("certifications")}>✦ Certifications</button>
          <button onClick={() => navigateTo("interests")}>♡ Interests</button>
          <button onClick={() => navigateTo("contact")}>✉ Contact</button>
        </nav>

        <div className="sidebar-footer">
          <p>Student Portfolio</p>
          <span>Learning • Building • Growing</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Welcome Section */}
        <section id="home" className="welcome-banner">
          <div>
            <p className="welcome-small">WELCOME TO MY DASHBOARD</p>
            <h1>Hello, I'm Bhawani!</h1>
            <p>
              B.Tech Student | CSE (AI & ML)
            </p>
            <p className="welcome-description">
              Exploring technology, developing new skills and building
              meaningful projects.
            </p>
            <button
              className="primary-button"
              onClick={() => navigateTo("profile")}
            >
              Explore My Profile →
            </button>
          </div>

          <div className="welcome-avatar">BY</div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">🎓</span>
            <h2>9.63</h2>
            <p>Current CGPA</p>
          </div>

          <div className="stat-card">
            <span className="stat-icon">💻</span>
            <h2>8+</h2>
            <p>Technical Skills</p>
          </div>

          <div className="stat-card">
            <span className="stat-icon">🚀</span>
            <h2>3</h2>
            <p>Projects</p>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📜</span>
            <h2>5</h2>
            <p>Courses & Certifications</p>
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="dashboard-section">
          <div className="section-heading">
            <p>GET TO KNOW ME</p>
            <h2>My Profile</h2>
          </div>

          <div className="profile-card">
            <div className="profile-avatar">BY</div>

            <div className="profile-details">
              <h2>Bhawani Yerraboina</h2>
              <p className="profile-role">B.Tech Student — CSE (AI & ML)</p>
              <p>
                Sreenidhi University | 2nd Year | Semester 4
              </p>
              <p>Expected Graduation: 2029</p>
            </div>

            <div className="cgpa-box">
              <span>Current CGPA</span>
              <h2>9.63</h2>
            </div>
          </div>

          <div className="profile-info-grid">
            <div className="profile-extra-card">
              <h3>Languages Known</h3>
              <p>Languages I can communicate in</p>
              <div className="profile-tags">
                <span>English</span>
                <span>Hindi</span>
                <span>Telugu</span>
              </div>
            </div>

            <div className="profile-extra-card">
              <h3>Personal Strengths</h3>
              <p>Qualities that support my learning and growth</p>
              <div className="profile-tags">
                <span>Quick Learner</span>
                <span>Problem Solving</span>
                <span>Adaptability</span>
              </div>
            </div>

            <div className="profile-extra-card career-objective">
              <h3>Career Objective</h3>
              <p>
                To become a skilled software developer and explore
                Artificial Intelligence and Machine Learning. I aim
                to continuously improve my technical knowledge,
                develop practical skills and build meaningful
                technology solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="dashboard-section">
          <div className="section-heading">
            <p>MY ACADEMIC JOURNEY</p>
            <h2>Education</h2>
          </div>

          <div className="education-list">
            <div className="education-card">
              <div className="education-icon">🎓</div>
              <div>
                <h3>Bachelor of Technology (B.Tech)</h3>
                <p>Sreenidhi University</p>
                <span>CSE — Artificial Intelligence & Machine Learning</span>
                <span>2nd Year | Semester 4 | Expected Graduation: 2029</span>
                <strong>CGPA: 9.63</strong>
              </div>
            </div>

            <div className="education-card">
              <div className="education-icon">📚</div>
              <div>
                <h3>Intermediate (12th)</h3>
                <p>Sri Chaitanya Junior College</p>
              </div>
            </div>

            <div className="education-card">
              <div className="education-icon">🏫</div>
              <div>
                <h3>School Education</h3>
                <p>Army Public School</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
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

        {/* Projects */}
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

        {/* Certifications */}
        <section id="certifications" className="dashboard-section">
          <div className="section-heading">
            <p>COURSES AND LEARNING</p>
            <h2>Certifications</h2>
          </div>

          <div className="certifications-list">
            {certifications.map((certificate, index) => (
              <div className="certification-card" key={index}>
                <div className="certificate-icon">📜</div>
                <div>
                  <h3>{certificate.name}</h3>
                  <p>{certificate.provider}</p>
                </div>
                <a
  href={certificate.link}
  target="_blank"
  rel="noreferrer"
>
  View Course ↗
</a>
              </div>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section id="interests" className="dashboard-section">
          <div className="section-heading">
            <p>WHAT INSPIRES ME</p>
            <h2>Interests</h2>
          </div>

          <div className="interests-container">
            {interests.map((interest, index) => (
              <span className="interest-tag" key={index}>
                ✧ {interest}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="dashboard-section">
          <div className="section-heading">
            <p>LET'S CONNECT</p>
            <h2>Contact Me</h2>
          </div>

          <div className="contact-card">
            <h3>Get in Touch</h3>
            <p>
              Feel free to connect with me through the following platforms.
            </p>

            <div className="contact-details">
  <p>
    <strong>Email:</strong>
    <a href={`mailto:${contactDetails.email}`}>
      {contactDetails.email}
    </a>
  </p>

  <p>
    <strong>GitHub:</strong>
    <a href={contactDetails.github} target="_blank" rel="noreferrer">
      Visit my GitHub ↗
    </a>
  </p>

  <p>
    <strong>LinkedIn:</strong>
    <a href={contactDetails.linkedin} target="_blank" rel="noreferrer">
      Visit my LinkedIn ↗
    </a>
  </p>
</div>
</div>
        </section>

        <footer className="dashboard-footer">
          <p>© 2026 Bhawani Yerraboina</p>
          <span>Designed with React JS</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
