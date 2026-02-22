import React, { useState } from 'react';
import { UserPlus, QrCode, ScanEye, ShieldCheck } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      icon: <UserPlus size={28} />,
      title: "Registro en el MIS",
      subtitle: "Ingreso de datos clínicos",
      description: "Acude a un centro médico afiliado o usa nuestro portal seguro. Un profesional validará tu historial clínico, alergias y contactos de emergencia en nuestra red."
    },
    {
      id: 1,
      icon: <QrCode size={28} />,
      title: "Generación de MediQR",
      subtitle: "Tu identificador único",
      description: "El sistema encripta tus datos y genera un código QR exclusivo. Úsalo como tarjeta física, sticker para tu casco, o fondo de pantalla en tu celular."
    },
    {
      id: 2,
      icon: <ScanEye size={28} />,
      title: "Escaneo Vital",
      subtitle: "Respuesta en segundos",
      description: "En caso de emergencia, cualquier persona o paramédico puede escanear tu código. No necesitan instalar aplicaciones adicionales."
    },
    {
      id: 3,
      icon: <ShieldCheck size={28} />,
      title: "Privacidad Inteligente",
      subtitle: "Georreferenciación activa",
      description: "Si el escaneo ocurre en la calle, solo muestra datos básicos para salvarte. Si es dentro de un hospital, libera tu historia clínica completa al personal médico."
    }
  ];

  return (
    <section id="como-funciona" className="how-section">
      <div className="how-header">
        <span className="how-badge">PROTOCOLO DE USO</span>
        <h2>¿Cómo funciona MediQR?</h2>
        <p>Integración perfecta entre tecnología y respuesta médica inmediata.</p>
      </div>

      <div className="how-container">
        {/* Navegación del Carrusel / Pestañas */}
        <div className="how-nav">
          {steps.map((step, index) => (
            <button 
              key={step.id}
              className={`how-nav-btn ${activeStep === index ? 'active' : ''}`}
              onClick={() => setActiveStep(index)}
            >
              <div className="how-nav-icon">{step.icon}</div>
              <div className="how-nav-text">
                <span className="step-num">Paso {index + 1}</span>
                <span className="step-title">{step.title}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Contenido Activo (La "pantalla" del carrusel) */}
        <div className="how-content-display glass-panel">
          <div className="display-header">
            <div className="display-icon-large">
              {steps[activeStep].icon}
            </div>
            <div className="display-titles">
              <h3>{steps[activeStep].title}</h3>
              <h4>{steps[activeStep].subtitle}</h4>
            </div>
          </div>
          
          <div className="display-body">
            <p>{steps[activeStep].description}</p>
          </div>
          
          {/* Indicador de progreso visual */}
          <div className="progress-bar-container">
            <div 
              className="progress-fill" 
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;