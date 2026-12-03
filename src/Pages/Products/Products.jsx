import React from 'react';

function Products() {
  const products = [
    'Sedan',
    'SUV',
    'Coupe',
    'Convertible'
  ];

  return (
    <section className="section">
      <h1>OUR CARS</h1>

      <div className="car-container">
        {products.map((product, index) => (
          <div className="car-card" key={index}>
            <h2>{product}</h2>
            <p>Explore our premium automobile collection.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
