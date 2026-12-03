
import React from 'react';

function Products() {

  const cars = [
    {
      name: "BMW M4 Competition",
      price: "₹1.53 Crore",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
      description: "Powerful performance with a premium sporty design."
    },
    {
      name: "Mercedes-Benz C-Class",
      price: "₹58 Lakh",
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
      description: "Luxury, comfort and advanced technology."
    },
    {
      name: "Audi R8",
      price: "₹2.30 Crore",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800",
      description: "Experience exceptional speed and performance."
    },
    {
      name: "Porsche 911",
      price: "₹2 Crore",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
      description: "Iconic sports car with outstanding engineering."
    },
    {
      name: "Ford Mustang",
      price: "₹75 Lakh",
      image: "https://images.unsplash.com/photo-1584345604476-8ec5f452d1f2?w=800",
      description: "Classic muscle car with powerful styling."
    },
    {
      name: "Lamborghini Huracan",
      price: "₹4 Crore",
      image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800",
      description: "Supercar design with thrilling performance."
    }
  ];

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold text-danger">OUR COLLECTION</h1>
        <p className="text-secondary">
          Explore our premium collection of luxury and sports cars.
        </p>
      </div>

      <div className="row g-4">

        {cars.map((car, index) => (
          <div className="col-lg-4 col-md-6" key={index}>

            <div className="card h-100 shadow border-0">

              <img
                src={car.image}
                className="card-img-top"
                alt={car.name}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body">

                <h5 className="card-title fw-bold">
                  {car.name}
                </h5>

                <p className="card-text text-secondary">
                  {car.description}
                </p>

                <h5 className="text-danger fw-bold">
                  {car.price}
                </h5>

                <button className="btn btn-dark w-100 mt-2">
                  View Details
                </button>

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Products;
