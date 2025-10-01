import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import {StateManagement} from '../store/store.js'

export default function Signin() {
  let {Signin} = StateManagement();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle submit

  
   async function handleSubmit(e) {
     e.preventDefault();
    console.log("Login Data:", form);
    await Signin(form)
    
  } 

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center vh-100 shadow-lg bg-success">
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4 text-success fw-bold"> Signin</h3>
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-primary">Email</label>
            <input
              type="email"
              className="form-control border-primary"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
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
          <button type="submit" className="btn bg-success text-white  w-100 fw-bold">
            ✅ Sign In
          </button>

          {/* Link to Signup */}
          <p className="mt-3 text-center">
            Don’t have an account?{" "}
            <Link to="/signup" className="fw-bold text-decoration-none text-success">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

