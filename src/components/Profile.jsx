
function Profile() {
  return (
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
          <p>Sreenidhi University | 2nd Year | Semester 4</p>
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
  );
}

export default Profile;
