// src/components/Features.jsx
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
        <h3>Georreferenciado</h3>
        <p>
          Bloqueo automático de datos sensibles si estás en la calle. 
          Solo libera el historial completo dentro de un hospital.
        </p>
      </div>

      <div className="card glass">
        <div className="icon-box">
          <Zap size={32} />
        </div>
        <h3>Acceso Inmediato</h3>
        <p>
          Sin instalar Apps. Los paramédicos solo necesitan su cámara 
          para salvarte la vida en segundos.
        </p>
      </div>

      <div className="card glass">
        <div className="icon-box">
          <ShieldCheck size={32} />
        </div>
        <h3>100% Seguro</h3>
        <p>
          Notificaciones en tiempo real. Sabrás exactamente quién escaneó 
          tu código, dónde y a qué hora.
        </p>
      </div>
    </section>
  );
};

export default Features;