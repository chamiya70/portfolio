function Hero() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-container">

        <div className="hero-left fade-left">
          <p className="available">AVAILABLE FOR NEW PROJECTS</p>

          <h1>
            From <span>Sketch</span> to <br />
            <span>Scale</span> — I Build <br />
            the Web You Imagine
          </h1>

          <p className="hero-desc">
            Full-stack developer focused on scalable systems
            and modern digital experiences.
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => scrollTo("contact")}
            >
              Hire Me
            </button>

            <button
              className="btn-outline"
              onClick={() => scrollTo("projects")}
            >
              Explore Projects
            </button>
          </div>
        </div>

        <div className="hero-card fade-right">
          <pre>
{`const developer = {
  name: "Your Name",
  role: "Full Stack Developer",
  stack: ["React", "Node.js", "MongoDB"]
}`}
          </pre>
        </div>

      </div>
    </section>
  );
}

export default Hero;
