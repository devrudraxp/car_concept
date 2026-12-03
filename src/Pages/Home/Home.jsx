import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section className="hero-section text-white d-flex align-items-center">
        <div className="container">
          <h1 className="display-2 fw-bold">
            DRIVE YOUR <span>DREAM.</span>
          </h1>

          <p className="lead">
            Discover premium cars, explore modern designs
            and experience the future of driving.
          </p>

          <Link to="/products" className="btn btn-danger btn-lg mt-3">
            Explore Cars
          </Link>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="fw-bold">WELCOME TO CAR CONCEPT</h2>
        <p className="text-secondary">
          Your destination for discovering exceptional automobiles.
          Explore our collection of stylish, powerful and reliable cars.
        </p>
      </section>
    </>
  );
}

export default Home;