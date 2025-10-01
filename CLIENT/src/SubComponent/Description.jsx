import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { StateManagement } from "../store/store.js";
import { useParams } from "react-router-dom";
import Footer from "../Footer/footer.jsx";

export default function ProductDescription() {
  let { SingleProduct, GetSingleProduct ,addCart} = StateManagement();
  let { id } = useParams();

  let [cs,setcs] = useState(false)

  function addtocart(id){
    addCart(id)
    setcs(true);
  }

  useEffect(() => {
    GetSingleProduct(id);
  }, [GetSingleProduct, id]);6

  if (!SingleProduct) {
    return <p className="text-center text-muted my-5">No product found.</p>;
  }

  return (
    <>
    <div className="container my-5">
      <div className="row shadow-lg p-4 rounded bg-light mb-4">
        {/* Product Image */}
        <div className="col-md-5 text-center">
          <img
            src={SingleProduct.img}
            alt={SingleProduct.name}
            className="img-fluid rounded"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </div>

        {/* Product Details */}
        <div className="col-md-7">
          <h2 className="fw-bold">{SingleProduct.name}</h2>
          <p className="text-muted mb-1">
            <strong>Brand:</strong> {SingleProduct.brand}
          </p>
          <p className="text-muted mb-1">
            <strong>Category:</strong> {SingleProduct.category}
          </p>
          <h4 className="text-success mb-3">Price :{SingleProduct.price}</h4>

          <p className="lead">{SingleProduct.description}</p>

          {/* Action Buttons */}
          <div className="d-flex gap-3 mt-4">
            <button className="btn btn-success btn-lg" onClick={()=>{addtocart(id)}  } disabled={cs}  >{cs? "Added" : "ADD"}</button>
            <button className="btn btn-outline-dark btn-lg">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
      <Footer/>
    </>
  );
}
