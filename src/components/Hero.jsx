// src/components/Hero.jsx
import React, { useState, useEffect } from 'react';
import { ArrowRight, HeartPulse } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  // Definimos 3 variaciones de latidos para que se vea aleatorio
  const variations = [
    // 1. Latido Normal
    "M0,100 L200,100 L230,70 L260,130 L290,10 L330,190 L360,100 L450,100 L480,80 L510,120 L540,100 L900,100",
    // 2. Latido Doble (Tachycardia leve)
    "M0,100 L150,100 L170,60 L190,140 L210,100 L240,100 L260,50 L290,150 L310,20 L340,180 L370,100 L900,100",
    // 3. Latido Pequeño (Ritmo bajo)
    "M0,100 L200,100 L230,85 L260,115 L290,50 L330,150 L360,100 L900,100"
  ];

  const [currentPath, setCurrentPath] = useState(variations[0]);
  // Estado para forzar el reinicio de la animación CSS
  const [key, setKey] = useState(0); 

  useEffect(() => {
    // Cada 3 segundos (lo que dura la animación), cambiamos el latido
    const interval = setInterval(() => {
      // Elegir uno al azar
      const randomIndex = Math.floor(Math.random() * variations.length);
      setCurrentPath(variations[randomIndex]);
      setKey(prev => prev + 1); // Esto reinicia la animación del punto y la línea
    }, 2000); // 3000ms = 3 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="realistic-monitor-container">
        <svg 
          className="monitor-svg" 
          viewBox="0 0 900 200" 
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="pulse-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: 'var(--primary)', stopOpacity: 0}} />
              <stop offset="50%" style={{stopColor: 'var(--primary)', stopOpacity: 0.5}} />
              <stop offset="90%" style={{stopColor: 'var(--primary)', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#fff', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          
          
          <path 
            key={`path-${key}`}
            className="ekg-path-random" 
            d={currentPath} 
          />
          
          <circle 
            key={`dot-${key}`}
            className="leading-dot-random" 
            r="6" 
            fill="#fff"
            style={{ offsetPath: `path('${currentPath}')` }}
          />
        </svg>
      </div>

      <div className="hero-content">
        <div className="medical-badge">
          <HeartPulse size={18} className="pulse-icon" /> SISTEMA DE RESPUESTA VITAL
        </div>

        <h1>
          Tu voz cuando <br />
          <span className="vital-text">no puedes hablar</span>
        </h1>
        <p>
          El primer sistema QR con <strong>Privacidad Inteligente</strong>. 
          Tus datos médicos críticos, disponibles instantáneamente para los equipos de emergencia.
        </p>
        
        <div className="hero-buttons">
          <button className="cta-button pulse-button">
            Activar mi VitalTag <ArrowRight size={20} />
          </button>
          <button className="secondary-button">Cómo funciona</button>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop" 
          alt="Tecnología Médica de Emergencia" 
          className="main-img"
        />
      </div>
    </section>
  );
};

export default Hero;