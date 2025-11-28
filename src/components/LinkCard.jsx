import React from 'react';
import './LinkCard.css';

const LinkCard = ({ title, url, icon, variant = 'standard', label }) => {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`link-card ${variant}`}
        >
            {icon && <span className="link-icon">{icon}</span>}
            <div className="link-content">
                <span className="link-title">{title}</span>
                {label && <span className="link-label">{label}</span>}
            </div>
            {variant === 'standard' && (
                <div className="link-arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            )}
        </a>
    );
};

export default LinkCard;
