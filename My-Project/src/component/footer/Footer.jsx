import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 pt-12 pb-6 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* About */}
          <div>
            <h2 className="mb-4 text-2xl font-bold">
              Eco <span className="text-amber-500">Home</span>
            </h2>

            <p className="leading-7 text-gray-400">
              We create eco-friendly homes with sustainable hiin  designs,
              energy-efficient solutions, and comfortable living spaces
              for a greener future.
            </p>

            {/* Social Media Links */}
            <div className="mt-5 flex gap-5">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition duration-300 hover:-translate-y-1 hover:text-amber-500"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition duration-300 hover:-translate-y-1 hover:text-amber-500"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="transition duration-300 hover:-translate-y-1 hover:text-amber-500"
              >
                <FaTwitter size={20} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="transition duration-300 hover:-translate-y-1 hover:text-red-500"
              >
                <FaYoutube size={22} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link to="/" className="transition hover:text-amber-500">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="transition hover:text-amber-500">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/services" className="transition hover:text-amber-500">
                  Services
                </Link>
              </li>

              <li>
                <Link to="/contact" className="transition hover:text-amber-500">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Our Services
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Eco-Friendly Home Design</li>
              <li>Solar Energy Solutions</li>
              <li>Water Conservation</li>
              <li>Energy Efficiency</li>
              <li>Green Spaces</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Contact Us
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <FaLocationDot className="mt-1 shrink-0 text-amber-500" />
                <span>Pune, Maharashtra, India</span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhone className="shrink-0 text-amber-500" />
                <a
                  href="tel:+919876543210"
                  className="transition hover:text-amber-500"
                >
                  +91 8830013493
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-amber-500" />
                <a
                  href="mailto:info@example.com"
                  className="break-all transition hover:text-amber-500"
                >
                  mehetreaishwarya1@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Eco Home. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;