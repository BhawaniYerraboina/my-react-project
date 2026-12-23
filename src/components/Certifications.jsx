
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

function Certifications() {
  return (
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
  );
}

export default Certifications;
