import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaMemory, FaLaptop, FaRecycle, FaTools } from 'react-icons/fa';
import './Home.css';

export default function Home() {
    useEffect(() => {
        document.title = 'WORPC | Montaje y Venta de Ordenadores';
    }, []);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-content">
                    <h1>Tu Ordenador Ideal, <span className="highlight">A Medida</span></h1>
                    <p>
                        En WORPC nos dedicamos a montar ordenadores a petición de clientes y ofrecemos una amplia gama de equipos nuevos y reacondicionados.
                        Potencia, rendimiento y calidad garantizada.
                    </p>
                    <div className="hero-btns">
                        <Link to="/products" className="btn btn-primary">
                            Ver Catálogo
                        </Link>
                        <Link to="/contact" className="btn btn-outline">
                            Solicitar Montaje
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services/Overview Section */}
            <section className="services-section">
                <div className="container">
                    <h2>Nuestros Servicios</h2>
                    <div className="services-grid">
                        <div className="service-card">
                            <FaTools className="service-icon" />
                            <h3>Montajes a Medida</h3>
                            <p>Diseñamos y montamos el PC de tus sueños pieza por pieza, ajustándonos a tu presupuesto y necesidades.</p>
                        </div>
                        <div className="service-card">
                            <FaMemory className="service-icon" />
                            <h3>Ordenadores Nuevos</h3>
                            <p>Explora nuestras series Mega Eco, Ultra Eco y Eco. Rendimiento nuevo al mejor precio.</p>
                        </div>
                        <div className="service-card">
                            <FaLaptop className="service-icon" />
                            <h3>Portátiles</h3>
                            <p>Soluciones portátiles para todo tipo de usuarios. Desde básicos hasta alto rendimiento.</p>
                        </div>
                        <div className="service-card">
                            <FaRecycle className="service-icon" />
                            <h3>Reacondicionados</h3>
                            <p>Equipos revisados y garantizados con un precio inmejorable. Serie Eco, Super Eco y Mega Eco.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
