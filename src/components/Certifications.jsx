const certifications = [
  {
    title: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    file: "/certificates/operating-systems-basics.pdf",
  },
  {
    title: "Linux Unhatched",
    issuer: "Cisco Networking Academy",
    file: "/certificates/linux-unhatched.pdf",
  },
  {
    title: "Exploratory Data Analysis",
    issuer: "FutureSkills Prime - Nasscom",
    file: "/certificates/exploratory-data-analysis.pdf",
  },
  {
    title: "Acquiring Data",
    issuer: "FutureSkills Prime - Nasscom",
    file: "/certificates/acquiring-data.pdf",
  },
  {
    title: "Data Processing and Visualisation",
    issuer: "FutureSkills Prime - Nasscom",
    file: "/certificates/data-processing-and-visualisation.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="dashboard-section">
      <div className="section-heading">
        <p>MY LEARNING JOURNEY</p>
        <h2>Certifications</h2>
      </div>

      <div className="certifications-grid">
        {certifications.map((certification, index) => (
          <div className="certification-card" key={index}>
            <span>✦</span>
            <h3>{certification.title}</h3>
            <p>{certification.issuer}</p>

            <a
              href={certification.file}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              View Certificate ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;