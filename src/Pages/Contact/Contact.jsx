import React from 'react';

function Contact() {
  return (
    <div className="container py-5">
      <h2 className="text-center">Contact Us</h2>

      <form className="col-md-6 mx-auto">
        <input className="form-control mb-3"
          type="text" placeholder="Your Name" required />

        <input className="form-control mb-3"
          type="email" placeholder="Your Email" required />

        <textarea className="form-control mb-3"
          placeholder="Your Message" rows="5" required />

        <button className="btn btn-danger w-100" type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;