function Projects() {
  const projects = [
    {
      title: "Crypto Tracker",
      desc: "Live crypto dashboard using real-time APIs."
    },
    {
      title: "AI Generator",
      desc: "AI content tool powered by OpenAI API."
    },
    {
      title: "E-Commerce App",
      desc: "Full MERN stack shopping application."
    }
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2 className="fade-up">
          My Recent <span style={{ color: "var(--primary)" }}>Works</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card fade-up">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <button className="btn-outline">View Project</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;