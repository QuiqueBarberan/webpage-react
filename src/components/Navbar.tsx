import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaDesktop } from 'react-icons/fa';
import './Navbar.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const isActive = (path: string) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <FaDesktop className="navbar-icon" />
                    WORPC
                </Link>

                <div className="menu-icon" onClick={toggleMenu}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>

                <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <Link to="/" className={`nav-links ${isActive('/')}`} onClick={closeMenu}>
                            Inicio
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/products" className={`nav-links ${isActive('/products')}`} onClick={closeMenu}>
                            Productos
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className={`nav-links ${isActive('/contact')}`} onClick={closeMenu}>
                            Contacto
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
