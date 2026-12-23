const contactDetails = {
  email: "ybhawani007@gmail.com",
  github: "https://github.com/BhawaniYerraboina",
  linkedin: "https://linkedin.com/in/bhawani-yerraboina",
};

function Contact() {
  return (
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
  );
}

export default Contact;