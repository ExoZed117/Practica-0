import React from 'react';
import './Navbar.css'; 

// Definimos el logo como un componente interno para mantener el código limpio
const LogoIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
    <rect width="40" height="40" rx="10" fill="var(--primary)" fillOpacity="0.15"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M10 10H16V16H24V10H30V16H36V24H30V30H24V36H16V30H10V24H4V16H10V10ZM16 16V24H24V16H16Z" fill="var(--primary)"/>
    <rect x="6" y="6" width="6" height="6" rx="1.5" fill="var(--primary)"/>
    <rect x="28" y="6" width="6" height="6" rx="1.5" fill="var(--primary)"/>
    <rect x="6" y="28" width="6" height="6" rx="1.5" fill="var(--primary)"/>
    <rect x="28" y="26" width="4" height="4" rx="1" fill="var(--primary)"/>
  </svg>
);

const Navbar = () => {
  return (
    <header>
      {/* Nuevo contenedor del Logo */}
      <div className="logo-container">
        <LogoIcon />
        <div className="logo-text">
          Medi<span className="logo-highlight">QR</span>
        </div>
      </div>

      <nav>
        <a href="#como-funciona" className="nav-link">
          ¿Cómo funciona?
        </a>
        {/* Botón de Acceso MIS con estilo actualizado */}
        <a href="#" className="nav-btn-mis">
          Acceso MIS
        </a>
      </nav>
    </header>
  );
};

export default Navbar;