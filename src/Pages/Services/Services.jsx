import React from 'react';

function Services() {
  const services = [
    'Car Buying',
    'Car Selling',
    'Car Insurance',
    'Car Finance'
  ];

  return (
    <section className="section">
      <h1>OUR SERVICES</h1>

      <div className="car-container">
        {services.map((service, index) => (
          <div className="car-card" key={index}>
            <h2>{service}</h2>
            <p>Explore our automobile services.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;