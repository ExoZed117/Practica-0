import React from 'react';
import { MapPin, Zap, ShieldCheck } from 'lucide-react'; 
import './Features.css';

const Features = () => {
  return (
    <section className="features">
      <div className="card glass">
        <div className="icon-box">
          <MapPin size={32} />
        </div>
        <h3>Privacidad Inteligente</h3>
        <p>
          Georreferenciación activa: Si te escanean en la calle, solo mostramos tu tipo de sangre y contactos. El historial clínico completo solo se libera dentro de un hospital.
        </p>
      </div>

      <div className="card glass">
        <div className="icon-box">
          <Zap size={32} />
        </div>
        <h3>Acceso Universal</h3>
        <p>
          Cualquier persona puede escanear tu MediQR en una emergencia para saber cómo ayudarte. Los paramédicos no necesitan instalar apps adicionales.
        </p>
      </div>

      <div className="card glass">
        <div className="icon-box">
          <ShieldCheck size={32} />
        </div>
        <h3>Control Total</h3>
        <p>
          Recibe alertas en tiempo real en tu teléfono. Sabrás exactamente qué terminal médica escaneó tu código, dónde y a qué hora.
        </p>
      </div>
    </section>
  );
};

export default Features;