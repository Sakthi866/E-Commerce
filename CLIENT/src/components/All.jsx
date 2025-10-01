import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { StateManagement } from "../store/store.js";
import { Link } from "react-router-dom";
import Footer from "../Footer/footer.jsx";


export default function AllProducts() {
  
  const {product, GetProduct } = StateManagement();

  
  useEffect(() => {
    GetProduct();
  
  }, [GetProduct]);

  return (
    <>
  
          <div className="container my-4">
      <div className="row g-4">
        {product && product.length > 0 ? (
          product.map((p) => (
            <div key={p.id} className="col-md-4 col-sm-6">
              <Link to={`/description/${p._id}`} className="text-decoration-none">
              <div className="card shadow-lg border-0 rounded-3 h-100">
                <img
                  src={p.img}
                  className="card-img-top rounded-top img-fluid"
                  alt={p.name}
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{p.name}</h5>
                  <p className="text-muted mb-3"> {p.brand}</p>
                  <h6 className="text-success fw-bold">$  {p.price}</h6>
                </div>
              </div>
                 </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-muted">No products available</p>
        )}
      </div>
    
    </div>
    <Footer/>
   
    </>
 
  
  );
}
