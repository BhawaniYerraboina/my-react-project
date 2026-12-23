
function Navbar({ navigateTo }) {
  return (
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
  );
}

export default Navbar;
