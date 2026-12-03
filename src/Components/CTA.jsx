import React from 'react';
import { Link } from 'react-router-dom';

function CTA() {
  return (
    <section className="bg-danger text-white text-center p-5">
      <h2>Ready to Find Your Dream Car?</h2>
      <p>Explore our automobile collection today.</p>
      <Link to="/products" className="btn btn-light">
        Explore Now
      </Link>
    </section>
  );
}

export default CTA;