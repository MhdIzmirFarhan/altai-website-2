import '../styles/Contacts.css'

function Contact() {
  return (
    <section className="contact-page">

      <div className="contact-header">
        <span className="contact-label">CONTACT US</span>
        <h1>Let’s Build Something Great Together</h1>
        <p>
          Reach out to Altai Tech for inquiries, partnerships, or support.
          Our team is ready to assist you with innovative solutions.
        </p>
      </div>

      <div className="contact-container">

        {/* LEFT INFO SECTION */}
        <div className="contact-info">
          <h3>Get in Touch</h3>

          <p><strong>Email:</strong> info@altaitech.com</p>
          <p><strong>Phone:</strong> +60 12-345 6789</p>
          <p><strong>Address:</strong> Selangor, Malaysia</p>

          <div className="contact-note">
            We typically respond within 24–48 hours.
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <form className="contact-form">

          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Subject" />

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>

    </section>
  )
}

export default Contact