function Navbar() {
  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <h2 className="logo">DEVPORTFOLIO</h2>

        <ul className="nav-links">
          <li onClick={() => scrollTo("home")}>Home</li>
          <li onClick={() => scrollTo("projects")}>Projects</li>
          <li onClick={() => scrollTo("about")}>About</li>
          <li onClick={() => scrollTo("contact")}>Contact</li>
        </ul>

        <button
          className="btn-primary"
          onClick={() => scrollTo("contact")}
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}

export default Navbar;