import React from 'react';

function Services() {
  return (
    <div className="container py-5">
      <h1 className="text-center">Our Services</h1>
      <div className="row mt-4 text-center">
        {['Car Buying', 'Car Selling', 'Car Insurance', 'Car Finance'].map(item => (
          <div className="col-md-3 mb-3" key={item}>
            <div className="card p-4 shadow">
              <h5>{item}</h5>
              <p>Explore our automobile services.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;