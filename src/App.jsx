import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import CareerObjective from "./components/CareerObjective";
import Profile from "./components/Profile";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Interests from "./components/Interests";
import Contact from "./components/Contact";

function App() {
  const navigateTo = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar navigateTo={navigateTo} />

      <main className="main-content">
        <section id="home" className="welcome-banner">
          <div>
            <p className="welcome-small">WELCOME TO MY DASHBOARD</p>
            <h1>Hello, I'm Bhawani!</h1>
            <p>B.Tech Student | CSE (AI & ML)</p>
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

        {/* Career Objective */}
        <CareerObjective />

        {/* Dashboard Statistics */}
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

        {/* Dashboard Components */}
        <Profile />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Interests />
        <Contact />

        <footer className="dashboard-footer">
          <p>© 2026 Bhawani Yerraboina</p>
          <span>Designed with React JS</span>
        </footer>
      </main>
    </div>
  );
}

export default App;