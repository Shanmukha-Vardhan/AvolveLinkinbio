import React from 'react';
import './Socials.css';

const Socials = ({ links }) => {
    return (
        <div className="socials-container">
            {links.map((link, index) => (
                <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={link.platform}
                >
                    {link.icon}
                </a>
            ))}
        </div>
    );
};

export default Socials;
