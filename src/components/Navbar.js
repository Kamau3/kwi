import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Navbar = () => {
  return (
    <section data-bs-version="5.1" class="menu menu1 cid-tMunvxorwW" once="menu" id="menu1-e"> 
    <nav className="navbar navbar-dropdown navbar-expand-lg">
      <div className="container">
        <div className="navbar-brand">
          <span className="navbar-logo">
            <Link to="/">
              <img
                src="images/logo.svg"
                alt="Kwimu Logo"
                style={{ height: "3rem" }}
              />
            </Link>
          </span>
          <span className="navbar-caption-wrap">
            <Link className="navbar-caption text-primary display-7" to="/">
              Kwimu
            </Link>
          </span>
        </div>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <div className="hamburger">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav nav-dropdown" data-app-modern-menu="true">
            <li className="nav-item">
              <Link
                className="nav-link link text-black text-primary display-4"
                to="/about"
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link link text-black text-primary display-4"
                to="/development"
              >
                Development
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link link text-black text-primary display-4"
                to="/research"
              >
                Research
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link link text-black text-primary display-4"
                to="/marketing"
              >
                Marketing
              </Link>
            </li>
          </ul>
          <div className="navbar-buttons mbr-section-btn">
            <Link className="btn btn-info display-4" to="/">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  </section>
  );
};

export default Navbar;
