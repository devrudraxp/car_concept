import React from 'react';

function CTA({ onNavigate }) {
  return (
    <section className="cta">
      <h1>FIND YOUR DREAM CAR</h1>
      <p>Discover your perfect driving experience.</p>
      <button onClick={() => onNavigate('Products')}>
        Explore Cars
      </button>
    </section>
  );
}

export default CTA;