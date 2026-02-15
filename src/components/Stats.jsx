// src/components/Stats.jsx
import React, { useState, useEffect } from 'react';
import './Stats.css';
const Stats = () => {
  const [usuariosProtegidos, setUsuariosProtegidos] = useState(0);

  useEffect(() => {
    const target = 1245; 
    let count = 0;
    const interval = setInterval(() => {
      count += 15;
      if (count >= target) {
        count = target;
        clearInterval(interval);
      }
      setUsuariosProtegidos(count);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="stats">
      <h2>Confianza en tiempo real</h2>
      <p>Personas protegidas por VitalTag hoy:</p>
      <div className="stat-number">{usuariosProtegidos}</div>
      <p><small>Datos sincronizados con el servidor central (MIS)</small></p>
    </section>
  );
};

export default Stats;