import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { StateManagement } from "../store/store";

const CartPage = () => {
  const { item, getAllCart, OrderCart, removeCart } = StateManagement();
  const [cartItems, setCartItems] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    product: [], // will hold product IDs
  });

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Fetch cart from backend
  useEffect(() => {
    getAllCart();
  }, [getAllCart]);

  // Sync Zustand items to local state & add default quantity
  useEffect(() => {
    if (Array.isArray(item)) {
      const withQuantity = item
        .filter((p) => p) // skip null / undefined
        .map((p) => ({
          ...p,
          quantity: p.quantity ?? 1, // fallback if no quantity
        }));
      setCartItems(withQuantity);
    }
  }, [item]);

  // Collect cart IDs (always in sync with cartItems)
  const Ids = cartItems.map((i) => i._id);

  // Handle quantity change (+/-)
  const handleQuantityChange = (id, delta) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i._id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
      )
    );
  };

  // Handle item remove
  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i._id !== id));
    removeCart(id);
  };

  // Calculate total
  const calculateTotal = () =>
    cartItems
      .reduce((total, i) => total + (i.price || 0) * i.quantity, 0)
      .toFixed(2);

  // Handle order submit
  const handleOrder = () => {
    const orderData = {
      ...form,
      product: Ids, // include product IDs
    };
    OrderCart(orderData);
    console.log("Order submitted:", orderData);
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 display-4 fw-bold">Your Shopping Cart</h1>
      <div className="row">
        {/* Cart Items */}
        <div className="col-lg-8">
          {cartItems.length === 0 ? (
            <div className="alert alert-info text-center" role="alert">
              Your cart is empty. Start shopping now!
            </div>
          ) : (
            cartItems.map((i, idx) => (
              <div
                key={`${i._id}-${idx}`} // ✅ unique key
                className="card mb-3 shadow-sm border-0 rounded-3"
              >
                <div className="row g-0 align-items-center">
                  {/* Image */}
                  <div className="col-md-2">
                    <img
                      src={i.img}
                      alt={i.name}
                      className="img-fluid rounded-start"
                      style={{ maxHeight: "100px", objectFit: "cover" }}
                    />
                  </div>

                  {/* Product Name & Price */}
                  <div className="col-md-4">
                    <div className="card-body">
                      <h5 className="card-title fw-bold">{i.name}</h5>
                      <p className="card-text text-muted">
                        ${Number(i.price).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="col-md-3 d-flex align-items-center">
                    <div className="input-group w-50">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => handleQuantityChange(i._id, -1)}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        className="form-control text-center"
                        value={i.quantity}
                        readOnly
                      />
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => handleQuantityChange(i._id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="col-md-2 text-end">
                    <p className="fw-bold">
                      ${(Number(i.price) * i.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <div className="col-md-1 text-end">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemoveItem(i._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body">
              <h3 className="fw-bold mb-4">Order Summary</h3>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${calculateTotal()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
              {/* Button opens modal */}
              <button
                className="btn btn-success text-white w-100 mt-4 py-3 fw-bold"
                data-bs-toggle="modal"
                data-bs-target="#orderModal"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== ORDER MODAL ===================== */}
      <div
        className="modal fade"
        id="orderModal"
        tabIndex="-1"
        aria-labelledby="orderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div
            className="modal-content border-0 shadow-lg"
            style={{ borderRadius: "1rem", maxWidth: "800px", margin: "auto" }}
          >
            {/* Header */}
            <div className="modal-header text-white bg-success">
              <h5 className="modal-title fw-bold fs-4" id="orderModalLabel">
                🛒 Complete Your Order
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body p-5">
              <form className="row g-4">
                {/* Name */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    onChange={handleChange}
                    name="name"
                    type="text"
                    className="form-control form-control-lg rounded-3 shadow-sm"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input
                    onChange={handleChange}
                    name="email"
                    type="email"
                    className="form-control form-control-lg rounded-3 shadow-sm"
                    placeholder="example@email.com"
                  />
                </div>

                {/* Address */}
                <div className="col-12">
                  <label className="form-label fw-semibold">Address</label>
                  <textarea
                    onChange={handleChange}
                    name="address"
                    className="form-control form-control-lg rounded-3 shadow-sm"
                    rows="3"
                    placeholder="Enter your full address"
                  ></textarea>
                </div>

                {/* Mobile Number */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Mobile Number</label>
                  <input
                    onChange={handleChange}
                    name="mobile"
                    type="tel"
                    className="form-control form-control-lg rounded-3 shadow-sm"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="modal-footer px-5 pb-4">
              <button
                type="button"
                className="btn btn-outline-secondary rounded-3 px-4"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                onClick={handleOrder}
                type="button"
                className="btn btn-success rounded-3 px-5 fw-bold shadow-sm"
                style={{ fontSize: "1.1rem" }}
              >
                ✅ Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
