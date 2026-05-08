import '../styles/About.css'

function About() {
  return (
    <section className="about-page">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://via.placeholder.com/500x500"
            alt="Altai Tech"
          />
        </div>

        <div className="about-content">
          <span className="about-label">ABOUT ALTAI TECH</span>

          <h1>Innovating the Future of Technology</h1>

          <p>
            Altai Tech is committed to delivering innovative technology
            solutions that empower businesses through digital transformation,
            intelligent systems integration, and scalable enterprise
            infrastructure.
          </p>

          <div className="about-features">
            <div className="feature-card">
              <h3>Innovation</h3>
              <p>Advanced solutions for evolving industries.</p>
            </div>

            <div className="feature-card">
              <h3>Reliability</h3>
              <p>Trusted systems with consistent performance.</p>
            </div>

            <div className="feature-card">
              <h3>Excellence</h3>
              <p>Committed to high-quality delivery.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About