import React from 'react';

function Contact() {
  return (
    <section className="section">
      <h1>CONTACT US</h1>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <input type="tel" placeholder="Phone Number" />
        <textarea placeholder="Your Message" rows="5" required />

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;