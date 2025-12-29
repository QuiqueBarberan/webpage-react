import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaTelegram, FaTiktok, FaShoppingBag } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
    useEffect(() => {
        document.title = 'Contacto | WORPC';
    }, []);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        gender: '',
        age: '',
        subject: '',
        phone: '',
        message: '',
        budget: '',
        newsletter: false,
    });

    const [status, setStatus] = useState<'' | 'sending' | 'success' | 'error'>('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        // Cast to HTMLInputElement to access 'checked' safely if it is a checkbox
        const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('https://unslating-extemporally-shavonda.ngrok-free.dev/webhook-test/c1332048-97ef-41d4-be25-6446139c44d2', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({
                    name: '',
                    email: '',
                    gender: '',
                    age: '',
                    subject: '',
                    phone: '',
                    message: '',
                    budget: '',
                    newsletter: false,
                });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        }
    };

    return (
        <div className="contact-container container">
            <header className="contact-header">
                <h1>Contáctanos</h1>
                <p>Estamos aquí para ayudarte a construir el ordenador perfecto.</p>
            </header>

            {/* Linktree Section */}
            <section className="linktree-section">
                <h2>Síguenos y Escríbenos</h2>
                <div className="linktree-grid">
                    <a href="#" className="linktree-btn whatsapp">
                        <FaWhatsapp className="link-icon" /> WhatsApp
                    </a>
                    <a href="#" className="linktree-btn telegram">
                        <FaTelegram className="link-icon" /> Telegram
                    </a>
                    <a href="#" className="linktree-btn wallapop">
                        <FaShoppingBag className="link-icon" /> Wallapop
                    </a>
                    <a href="#" className="linktree-btn tiktok">
                        <FaTiktok className="link-icon" /> TikTok
                    </a>
                </div>
            </section>

            {/* Contact Form */}
            <section className="form-section">
                <h2>Formulario de Presupuesto</h2>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Nombre</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Correo Electrónico</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="form-row">
                        <div className="form-group half">
                            <label htmlFor="gender">Género</label>
                            <select id="gender" name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="">Selecciona...</option>
                                <option value="male">Hombre</option>
                                <option value="female">Mujer</option>
                                <option value="other">Otro</option>
                            </select>
                        </div>
                        <div className="form-group half">
                            <label htmlFor="age">Edad</label>
                            <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Teléfono</label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="subject">Asunto</label>
                        <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="budget">Presupuesto Aproximado (€)</label>
                        <input type="number" id="budget" name="budget" value={formData.budget} onChange={handleChange} placeholder="Ej: 800" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Mensaje / Especificaciones</label>
                        <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required></textarea>
                    </div>

                    <div className="form-group checkbox-group">
                        <input type="checkbox" id="newsletter" name="newsletter" checked={formData.newsletter} onChange={handleChange} />
                        <label htmlFor="newsletter">Suscribirse al boletín de noticias</label>
                    </div>

                    <button type="submit" className="btn-submit" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Enviando...' : 'Enviar Consulta'}
                    </button>

                    {status === 'success' && <p className="status-msg success">¡Mensaje enviado con éxito! Te contactaremos pronto.</p>}
                    {status === 'error' && <p className="status-msg error">Hubo un error al enviar el mensaje. Inténtalo de nuevo.</p>}
                </form>
            </section>
        </div>
    );
}
