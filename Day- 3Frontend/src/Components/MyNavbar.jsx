import React from 'react';
import { Link } from 'react-router-dom';
import { BsWalletFill } from "react-icons/bs";

const MyNavbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top py-3">
      <div className="container">
        {/* 2. Update the Brand Link Section */}
        {/* Clicking the logo should take you Home */}
    <Link className="navbar-brand fw-bold text-primary d-flex align-items-center" to="/">
           <BsWalletFill className="me-2 pb-1" size={30} />
            Expenses Management
    </Link>
        

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
             <li className="nav-item">
                {/* "to" points to the path "/" defined in App.jsx */}
            <Link className="nav-link active" to="/">
               Home
            </Link>
            </li>
            </li>
            <li className="nav-item">
                {/* This Link points to the path we set in App.jsx */}
            <Link to="/add-item" className="nav-link">
               Add Item
            </Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Features</a>
            </li>
            <li className="nav-item">
              <a className="btn btn-primary ms-3 btn-sm px-4 fw-bold text-white" href="#">Login</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default MyNavbar;