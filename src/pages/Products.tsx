import { useEffect } from 'react';
import { FaDesktop, FaLaptop, FaRecycle } from 'react-icons/fa';
import './Products.css';

interface Product {
    id: string;
    name: string;
    description: string;
    image: string;
}

const newComputers: Product[] = [
    {
        id: 'mega-eco',
        name: 'Serie Mega Eco',
        description: 'La opción más potente para los más exigentes. Rendimiento sin compromisos.',
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 'ultra-eco',
        name: 'Serie Ultra Eco',
        description: 'Equilibrio perfecto entre potencia y eficiencia. Ideal para gaming y trabajo pesado.',
        image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 'eco',
        name: 'Serie Eco',
        description: 'Rendimiento fiable para el día a día. Calidad a un precio accesible.',
        image: 'https://images.unsplash.com/photo-1547082299-bb768498f1d2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
];

const laptops: Product[] = [
    {
        id: 'laptop-eco',
        name: 'Eco',
        description: 'Movilidad básica para navegación y ofimática.',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 'laptop-super-eco',
        name: 'Super Eco',
        description: 'Mayor potencia para multitarea y edición ligera.',
        image: 'https://images.unsplash.com/photo-1531297420499-0f0eb6e7d200?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 'laptop-mega-eco',
        name: 'Mega Eco',
        description: 'Workstations móviles para profesionales.',
        image: 'https://images.unsplash.com/photo-1598331668826-20cecc596b86?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
];

const refurbished: Product[] = [
    {
        id: 'ref-eco',
        name: 'Eco',
        description: 'Recuperamos equipos funcionales dándoles una segunda vida.',
        image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 'ref-super-eco',
        name: 'Super Eco',
        description: 'Equipos de gama media actualizados y optimizados.',
        image: 'https://images.unsplash.com/photo-1592667332213-3b10b65f0486?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 'ref-mega-eco',
        name: 'Mega Eco',
        description: 'Gama alta restaurada. Máximo rendimiento a mitad de precio.',
        image: 'https://images.unsplash.com/photo-1593305841991-05c2e449ee08?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
];

export default function Products() {
    useEffect(() => {
        document.title = 'Nuestros Equipos | WORPC';
    }, []);

    return (
        <div className="products-container">
            <header className="products-header">
                <div className="container">
                    <h1>Nuestros Equipos</h1>
                    <p>Explora nuestra selección de ordenadores optimizados para cada necesidad.</p>
                </div>
            </header>

            {/* Ordenadores Nuevos */}
            <section className="product-section" id="new-computers">
                <div className="container">
                    <h2 className="section-title">
                        <FaDesktop className="section-icon" /> Ordenadores Nuevos
                    </h2>
                    <div className="products-grid">
                        {newComputers.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <button className="btn-details">Ver Detalles</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portátiles */}
            <section className="product-section alt-bg" id="laptops">
                <div className="container">
                    <h2 className="section-title">
                        <FaLaptop className="section-icon" /> Ordenadores Portátiles
                    </h2>
                    <div className="products-grid">
                        {laptops.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <button className="btn-details">Ver Detalles</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Reacondicionados */}
            <section className="product-section" id="refurbished">
                <div className="container">
                    <h2 className="section-title">
                        <FaRecycle className="section-icon" /> Ordenadores Reacondicionados
                    </h2>
                    <div className="products-grid">
                        {refurbished.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <button className="btn-details">Ver Detalles</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
