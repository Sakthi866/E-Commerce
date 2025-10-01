import React from "react";

export default function CustomerService() {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-4">
          <h2 className="text-center mb-4 fw-bold text-success">
            Customer Service
          </h2>
          <p className="text-center text-muted mb-4">
            Need help with your order, returns, or product inquiries? Our support
            team is always ready to assist you.
          </p>

          <div className="row text-center g-4">
            {/* Phone Support */}
            <div className="col-md-4">
              <div className="p-3 border rounded-3 h-100">
                <h5 className="fw-semibold">📞 Phone Support</h5>
                <p className="mb-1 text-muted">Mon–Sat: 9 AM – 8 PM</p>
                <a href="tel:+919876543210" className="fw-bold text-success">
                  +91 98765 43210
                </a>
              </div>
            </div>

            {/* Email Support */}
            <div className="col-md-4">
              <div className="p-3 border rounded-3 h-100">
                <h5 className="fw-semibold">📧 Email Support</h5>
                <p className="mb-1 text-muted">We reply within 24 hours</p>
                <a
                  href="mailto:support@mrgreen.com"
                  className="fw-bold text-success"
                >
                  support@mrgreen.com
                </a>
              </div>
            </div>

            {/* Live Chat */}
            <div className="col-md-4">
              <div className="p-3 border rounded-3 h-100">
                <h5 className="fw-semibold">💬 Live Chat</h5>
                <p className="mb-1 text-muted">Instant support available</p>
                <button className="btn btn-success rounded-pill px-4">
                  Start Chat
                </button>
              </div>
            </div>
          </div>

          {/* FAQ Link */}
          <div className="text-center mt-5">
            <a href="/help" className="btn btn-outline-success rounded-pill px-4">
              Browse FAQs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
