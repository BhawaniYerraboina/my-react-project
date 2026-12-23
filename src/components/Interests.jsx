
const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Software Development",
  "Problem Solving",
  "Learning New Technologies",
];

function Interests() {
  return (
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
  );
}

export default Interests;
