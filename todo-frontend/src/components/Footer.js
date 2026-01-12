import React from 'react';
import { FiGithub, FiHeart } from 'react-icons/fi';

function Footer() {
    return (
        <footer className="app-footer">
            <div className="footer-content">
                <span className="footer-text">
                    Designed & Developed with <FiHeart className="heart-icon" /> by
                </span>
                <a
                    href="https://github.com/shivaguru10"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                >
                    <FiGithub className="github-icon" />
                    <span className="developer-name">shivaguru10</span>
                </a>
            </div>
        </footer>
    );
}

export default Footer;
