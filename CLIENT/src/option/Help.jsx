import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Help() {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Help & Support</h2>

      {/* Section: FAQs */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="card-title mb-3">Frequently Asked Questions</h4>
          <div className="accordion" id="faqAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq1">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse1"
                >
                  How can I track my order?
                </button>
              </h2>
              <div
                id="collapse1"
                className="accordion-collapse collapse show"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  You can track your order in the <b>My Orders</b> section after
                  logging into your account. We’ll also email you tracking
                  updates.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="faq2">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse2"
                >
                  What is the return policy?
                </button>
              </h2>
              <div
                id="collapse2"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  You can return products within <b>7 days</b> of delivery if
                  they are unused and in original packaging. Please check the
                  Returns page for more details.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="faq3">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse3"
                >
                  How do I contact customer care?
                </button>
              </h2>
              <div
                id="collapse3"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  You can reach our support team via{" "}
                  <b>mr.green@gmail.com.com</b> or call us at <b>+91-9876543210</b>.
                  We’re available Mon–Sat, 9 AM – 8 PM.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section: Contact Options */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100 text-center p-3">
            <h5>Email Support</h5>
            <p className="text-muted">
              Write to us and we’ll respond within 24 hours.
            </p>
            <a href="mailto:help@yourstore.com" className="btn btn-success">
              mr.green@gmail.com
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100 text-center p-3">
            <h5>Call Us</h5>
            <p className="text-muted">Talk to our support team directly.</p>
            <a href="tel:+919876543210" className="btn btn-success">
              +91 98765 43210
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100 text-center p-3">
            <h5>Live Chat</h5>
            <p className="text-muted">
              Chat with us for quick resolutions during working hours.
            </p>
            <button className="btn btn-success">Start Chat</button>
          </div>
        </div>
      </div>
    </div>
  );
}
