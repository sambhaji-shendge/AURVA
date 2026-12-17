
function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
    e.target.reset();
  }

  return (
    <section className="page-section contact-page">

      <div className="section-heading">
        <p>WE WOULD LOVE TO HEAR FROM YOU</p>
        <h2>Contact AURVA</h2>
        <span>Have a question? Send us a message.</span>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <p className="contact-label">GET IN TOUCH</p>
          <h2>Let's Connect.</h2>
          <p className="contact-description">
            We are here to help you find your perfect jewellery.
            Our team would love to hear from you.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <small>EMAIL US</small>
              <p>hello@aurva.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>☎</span>
            <div>
              <small>CALL US</small>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <small>VISIT US</small>
              <p>Pune, Maharashtra, India</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us A Message</h2>
          <p>Fill in the details below and we will get back to you.</p>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email Address"
            required
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            required
          />

          <textarea
            placeholder="Write your message..."
            rows="5"
            required
          />

          <button type="submit" className="gold-button">
            SEND MESSAGE →
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;
