import '../styles/Solution.css'

function Solutions() {
  return (
    <section className="solutions-page">
      <div className="solutions-header">
        <span className="solutions-label">OUR SOLUTIONS</span>
        <h1>Technology Built for Modern Business</h1>
        <p>
          Altai Tech delivers scalable and intelligent technology solutions
          designed to optimize operations, improve security, and drive
          digital transformation.
        </p>
      </div>

      <div className="solutions-grid">

        <div className="solution-card">
          <img src="https://via.placeholder.com/400x220" alt="Enterprise Systems" />
          <h3>Enterprise Systems</h3>
          <p>
            Integrated systems designed to streamline business processes
            and improve operational efficiency.
          </p>
        </div>

        <div className="solution-card">
          <img src="https://via.placeholder.com/400x220" alt="Cloud Infrastructure" />
          <h3>Cloud Infrastructure</h3>
          <p>
            Secure and scalable cloud environments for reliable digital
            operations and future growth.
          </p>
        </div>

        <div className="solution-card">
          <img src="https://via.placeholder.com/400x220" alt="Security Solutions" />
          <h3>Security Solutions</h3>
          <p>
            Advanced protection systems to secure enterprise data,
            networks, and digital assets.
          </p>
        </div>

        <div className="solution-card">
          <img src="https://via.placeholder.com/400x220" alt="System Integration" />
          <h3>System Integration</h3>
          <p>
            Connecting technologies seamlessly for smarter and more
            efficient business ecosystems.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Solutions