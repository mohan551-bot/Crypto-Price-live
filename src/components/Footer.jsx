import React from 'react';

export const Footer = () => {
    return (
        <footer className="footer-cyberpunk">
            <div className="footer-container">
                <div className="footer-status">
                    <span className="status-dot"></span>
                    <span className="status-text">SYSTEM OPERATIONAL</span>
                </div>

                <div className="footer-content">
                    <p>Powered by <span className="highlight">CoinGecko API</span></p>
                    <span className="separator">|</span>
                    <p>Updated: <span className="live-time">LIVE</span></p>
                </div>
            </div>
        </footer>
    );
};
