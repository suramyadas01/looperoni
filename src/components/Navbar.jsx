import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
    const { user, loading } = useAuth();

    return (
        <nav className="navbar">
            <div className="nav-brand">looper<span className="accent">oni</span></div>
            <div className="nav-links">
                {user && (
                    <>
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
                    </>
                )}
            </div>
            <div className="nav-auth">
                {loading ? (
                    <span className="nav-loading">...</span>
                ) : user ? (
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => `nav-user ${isActive ? 'active' : ''}`}
                    >
                        <span className="user-avatar">
                            {user.email?.charAt(0).toUpperCase()}
                        </span>
                        <span className="user-email">{user.email}</span>
                    </NavLink>
                ) : (
                    <Link to="/login" className="nav-login-btn">
                        Sign In
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
