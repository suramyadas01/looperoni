import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-brand">RHYTHM<span className="accent">FORGE</span></div>
            <div className="nav-links">
                <NavLink
                    to="/"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    Studio
                </NavLink>
                <NavLink
                    to="/walkthrough"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    User Guide
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
