import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import {StateManagement} from '../store/store.js'

export default function Signup() {
 
  let {Signup} = StateManagement()

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle submit

  async function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Data:", form);

   await Signup(form);
    
  }

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center vh-100  bg-success shadow-lg">
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4 text-success fw-bold"> Signup</h3>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-primary">Name</label>
            <input
              type="text"
              className="form-control border-primary"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-success">Email</label>
            <input
              type="email"
              className="form-control border-success"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Mobile */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-warning">Mobile</label>
            <input
              type="number"
              className="form-control border-warning"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-danger">Password</label>
            <input
              type="password"
              className="form-control border-danger"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-success w-100 fw-bold">
            🚀 Sign Up
          </button>

          {/* Link to Signin */}
          <p className="mt-3 text-center">
            Already have an account?{" "}
            <Link to="/signin" className="fw-bold text-decoration-none text-success">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
