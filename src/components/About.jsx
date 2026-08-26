function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-title">
          <span>01 — About</span>
          <h2>A little about me.</h2>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <p className="about-lead">
              I'm a full-stack developer who enjoys turning ideas into
              reliable, intuitive and scalable web applications.
            </p>

            <p>
              I work across the frontend and backend, from building
              responsive interfaces with React to designing APIs and
              working with databases.
            </p>

            <p>
              My focus is writing clean code, creating great user
              experiences and continuously learning better ways to build
              software.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat">
              <strong>10+</strong>
              <span>Projects Built</span>
            </div>

            <div className="stat">
              <strong>2+</strong>
              <span>Years Experience</span>
            </div>

            <div className="stat">
              <strong>∞</strong>
              <span>Things To Learn</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;