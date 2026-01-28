import React from "react";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light pt-5">
      <div className="container">
        <div className="row gy-4">

          {/* Column 1 */}
          <div md={4} className="col-md-4">
            <h5 className="fw-bold">Catalyst X Conference 2026</h5>
            <p className="mt-3 mb-0">
              <strong>Theme:</strong> Igniting Innovation. Driving Impact.
            </p>
            <p className="mt-2">
              Catalyst X Conference is a premier gathering of innovators,
              leaders, creators, and professionals shaping the future of
              business, technology, and leadership in Africa.
            </p>
          </div>

          {/* Column 2 */}
          <div className="col-md-4">
            <h5 className="fw-bold">Contact</h5>
            <ul className="list-unstyled mt-3">
              <li className="mb-2">
                <strong>Date:</strong> To Be Announced
              </li>
              <li className="mb-2">
                <strong>Venue:</strong> Landmark Event Centre,
                Victoria Island, Lagos, Nigeria
              </li>
              <li className="mb-2">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:info@catalystxconference.com"
                  className="text-light text-decoration-none"
                >
                  info@catalystxconference.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong> +234 XXX XXX XXXX
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-4">
            <h5 className="fw-bold">Let the Countdown Begin</h5>
            <p className="mt-3">
              The future is closer than you think. Join industry leaders,
              innovators, and change-makers for a transformative experience at
              Catalyst X Conference.
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="text-center border-top border-secondary mt-5 pt-3 pb-3">
          <small>
            © 2026 Catalyst X Conference. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
