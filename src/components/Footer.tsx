import './Footer.css';
import { FaDesktop } from 'react-icons/fa';

export default function Footer() {
    return (
        <div className="footer-container">
            <section className="footer-content">
                <div className="footer-logo">
                    <FaDesktop className="footer-icon" />
                    WORPC
                </div>
                <small className="website-rights">WORPC © {new Date().getFullYear()}</small>
                <div className="footer-links">
                    {/* Add social links here later based on contact info */}
                </div>
            </section>
        </div>
    );
}
