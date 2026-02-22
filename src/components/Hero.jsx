import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  // --- LÓGICA DEL MONITOR SVG (Se mantiene igual) ---
  const variations = [
    "M0,100 L200,100 L230,70 L260,130 L290,10 L330,190 L360,100 L450,100 L480,80 L510,120 L540,100 L900,100",
    "M0,100 L150,100 L170,60 L190,140 L210,100 L240,100 L260,50 L290,150 L310,20 L340,180 L370,100 L900,100",
    "M0,100 L200,100 L230,85 L260,115 L290,50 L330,150 L360,100 L900,100"
  ];
  const [currentPath, setCurrentPath] = useState(variations[0]);
  const [key, setKey] = useState(0); 

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * variations.length);
      setCurrentPath(variations[randomIndex]);
      setKey(prev => prev + 1);
    }, 2000); 
    return () => clearInterval(interval);
  }, []);
  // --------------------------------------------------

  return (
    <section className="hero">
      <div className="realistic-monitor-container">
        <svg className="monitor-svg" viewBox="0 0 900 200" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="pulse-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#22d3ee', stopOpacity: 0}} />
              <stop offset="50%" style={{stopColor: '#22d3ee', stopOpacity: 0.5}} />
              <stop offset="90%" style={{stopColor: '#22d3ee', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#fff', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          <path key={`path-${key}`} className="ekg-path-random" d={currentPath} stroke="url(#pulse-gradient)" strokeWidth="3" fill="none" />
          <circle key={`dot-${key}`} className="leading-dot-random" r="6" fill="#fff" style={{ offsetPath: `path('${currentPath}')` }} />
        </svg>
      </div>

      <div className="hero-content">
        <div className="medical-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(34, 211, 238, 0.08)', color: '#22d3ee', padding: '8px 16px', borderRadius: '30px', fontSize: '13px', fontWeight: '700', marginBottom: '25px', letterSpacing: '0.5px', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
          
          {/* Isotipo pequeño para el badge */}
          <svg width="20" height="20" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-logo-pulse">
            <rect width="40" height="40" rx="10" fill="var(--primary)" fillOpacity="0.2"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M10 10H16V16H24V10H30V16H36V24H30V30H24V36H16V30H10V24H4V16H10V10ZM16 16V24H24V16H16Z" fill="var(--primary)"/>
            <rect x="6" y="6" width="6" height="6" rx="1.5" fill="var(--primary)"/>
            <rect x="28" y="6" width="6" height="6" rx="1.5" fill="var(--primary)"/>
            <rect x="6" y="28" width="6" height="6" rx="1.5" fill="var(--primary)"/>
            <rect x="28" y="26" width="4" height="4" rx="1" fill="var(--primary)"/>
          </svg>
          
          SISTEMA DE IDENTIFICACIÓN MÉDICA
        </div>

        <h1 style={{ fontSize: '3.8rem', lineHeight: '1.1', marginBottom: '25px', color: '#f8fafc', fontWeight: '800' }}>
          Tu voz cuando <br />
          <span className="vital-text" style={{ color: '#22d3ee', textShadow: '0 0 40px rgba(34,211,238,0.3)' }}>más lo necesitas</span>
        </h1>
        
        <p style={{ color: '#94a3b8', fontSize: '1.15rem', lineHeight: '1.7', marginBottom: '35px', maxWidth: '550px' }}>
          El primer sistema de emergencias con <strong>Privacidad Inteligente y Georreferenciación</strong>. 
          Tus datos médicos críticos, disponibles al instante mediante tu código MediQR.
        </p>
        
        <div className="hero-buttons" style={{ display: 'flex', gap: '15px' }}>
          <button className="cta-button pulse-button" style={{ backgroundColor: '#22d3ee', color: '#020617', padding: '14px 28px', borderRadius: '12px', border: 'none', fontWeight: 'bold', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', boxShadow: '0 0 30px rgba(34, 211, 238, 0.3)' }}>
            Obtener mi MediQR <ArrowRight size={20} />
          </button>
          <a href="#como-funciona" className="secondary-button" style={{ backgroundColor: 'rgba(30, 41, 59, 0.4)', color: '#f8fafc', padding: '14px 28px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', textDecoration: 'none', fontWeight: 'bold', fontSize: '1rem', display: 'flex', alignItems: 'center', backdropFilter: 'blur(10px)' }}>
            Cómo funciona
          </a>
        </div>
      </div>

      <div className="hero-image-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* AQUÍ ESTÁ EL CAMBIO PRINCIPAL: El Logo Gigante en lugar de la imagen */}
        <svg className="hero-main-logo" width="450" height="450" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="10" fill="var(--primary)" fillOpacity="0.05"/> {/* Fondo muy sutil */}
            <path fillRule="evenodd" clipRule="evenodd" d="M10 10H16V16H24V10H30V16H36V24H30V30H24V36H16V30H10V24H4V16H10V10ZM16 16V24H24V16H16Z" fill="var(--primary)"/>
            <rect x="6" y="6" width="6" height="6" rx="1.5" fill="var(--primary)"/>
            <rect x="28" y="6" width="6" height="6" rx="1.5" fill="var(--primary)"/>
            <rect x="6" y="28" width="6" height="6" rx="1.5" fill="var(--primary)"/>
            <rect x="28" y="26" width="4" height="4" rx="1" fill="var(--primary)"/>
            
            {/* Sombra/Resplandor adicional para el logo grande */}
            <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </svg>
      </div>
    </section>
  );
};

export default Hero;