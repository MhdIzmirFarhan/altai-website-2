import '../styles/Products.css'

function Products() {
  return (
    <section className="products-page">
      <div className="products-header">
        <span className="products-label">OUR PRODUCTS</span>
        <h1>Innovative Products for Smarter Operations</h1>
        <p>
          Altai Tech offers advanced technology products engineered to
          improve efficiency, connectivity, and operational performance
          across modern enterprises.
        </p>
      </div>

      <div className="products-grid">

        <div className="product-card">
          <img src="https://via.placeholder.com/400x250" alt="Smart Devices" />
          <h3>Smart Devices</h3>
          <p>
            Intelligent hardware built for automation, monitoring,
            and seamless digital integration.
          </p>
        </div>

        <div className="product-card">
          <img src="https://via.placeholder.com/400x250" alt="Networking Systems" />
          <h3>Networking Systems</h3>
          <p>
            High-performance connectivity solutions for secure and
            scalable business communication.
          </p>
        </div>

        <div className="product-card">
          <img src="https://via.placeholder.com/400x250" alt="Security Platforms" />
          <h3>Security Platforms</h3>
          <p>
            Enterprise-grade protection systems designed for
            modern digital infrastructure.
          </p>
        </div>

        <div className="product-card">
          <img src="https://via.placeholder.com/400x250" alt="Data Management" />
          <h3>Data Management</h3>
          <p>
            Smart platforms for organizing, processing,
            and optimizing enterprise data.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Products