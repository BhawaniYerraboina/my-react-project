
function Education() {
  return (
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
  );
}

export default Education;
