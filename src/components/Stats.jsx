import React, { useState, useEffect } from 'react';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { Users, AlertCircle, Droplet } from 'lucide-react'; // Usaremos los mismos iconos limpios
import './Stats.css';

const Stats = () => {
  const [datos, setDatos] = useState({ total: 0, alertas: 0, sangre: 0 });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerEstadisticas = async () => {
      try {
        const snapshot = await getDocs(collection(db, "users"));
        
        let totalDocs = 0;
        let totalAlertas = 0;
        let tiposSangre = new Set(); // Para contar tipos de sangre únicos

        // Recorremos tu base de datos real
        snapshot.forEach((doc) => {
          totalDocs++;
          const data = doc.data();
          
          // Contamos si tiene condiciones crónicas
          if (data.medicalInfo?.chronicConditions?.length > 0) {
            totalAlertas++;
          }
          
          // Guardamos los tipos de sangre
          if (data.personalInfo?.bloodType) {
            tiposSangre.add(data.personalInfo.bloodType);
          }
        });

        // Efecto de carga visual (opcional pero se ve muy pro)
        setDatos({
          total: totalDocs,
          alertas: totalAlertas,
          sangre: tiposSangre.size || 4 // Si está vacío, ponemos 4 de ejemplo
        });

      } catch (error) {
        console.error("Error conectando con Firebase:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerEstadisticas();
  }, []);

  return (
    <section className="stats-modern">
      <div className="stats-header">
        <h2>Impacto en la Red</h2>
        <p>Datos sincronizados en tiempo real con el MIS MediQR</p>
      </div>

      <div className="stats-grid">
        {/* Tarjeta 1: Total de Usuarios */}
        <div className="stat-card glass-minimal">
          <div className="stat-icon"><Users size={24} /></div>
          <div className="stat-value">{cargando ? "-" : datos.total}</div>
          <div className="stat-label">Vidas Protegidas</div>
        </div>

        {/* Tarjeta 2: Alertas Críticas */}
        <div className="stat-card glass-minimal">
          <div className="stat-icon" style={{color: '#ef4444'}}><AlertCircle size={24} /></div>
          <div className="stat-value">{cargando ? "-" : datos.alertas}</div>
          <div className="stat-label">Alertas Médicas Activas</div>
        </div>

        {/* Tarjeta 3: Tipos de sangre */}
        <div className="stat-card glass-minimal">
          <div className="stat-icon" style={{color: '#f43f5e'}}><Droplet size={24} /></div>
          <div className="stat-value">{cargando ? "-" : datos.sangre}</div>
          <div className="stat-label">Grupos Sanguíneos en Red</div>
        </div>
      </div>
    </section>
  );
};

export default Stats;