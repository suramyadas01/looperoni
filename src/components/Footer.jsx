import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const { user } = useAuth();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <span className="footer-logo">looper<span className="accent">oni</span></span>
                    <span className="footer-tagline">Create. Sequence. Produce.</span>
                </div>

                <nav className="footer-links">
                    {user && <Link to="/profile">My Account</Link>}
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/terms">Terms of Service</Link>
                    <Link to="/feedback">Feedback</Link>
                </nav>

                <div className="footer-copyright">
                    &copy; {currentYear} looperoni. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
