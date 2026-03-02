function About() {
  return (
    <section id="about">
      <div className="container fade-up">
        <h2>
          Everything About{" "}
          <span style={{ color: "var(--primary)" }}>Me</span>
        </h2>

        <p>
          I build scalable web systems combining strong backend logic
          with beautiful frontend experiences.
        </p>

        <p style={{ marginTop: "20px" }}>
          My focus is performance, clean architecture, and modern UI design.
        </p>
      </div>
    </section>
  );
}

export default About;