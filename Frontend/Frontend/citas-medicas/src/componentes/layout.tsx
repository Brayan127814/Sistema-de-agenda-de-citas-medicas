// components/Layout.tsx
import React, { useState, useEffect } from 'react';
import { obtenerCitas, Cita } from 'Api/citas.api.';
import '../styles/layout.css';
import { Link } from 'react-router-dom';

export function Layout() {
  const [citas, setCitas] = useState<Cita[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCitas = async () => {
      try {
        const citasData = await obtenerCitas();
        setCitas(citasData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchCitas();
  }, []);

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const formatTime = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredCitas = citas.filter(cita => 
    cita.paciente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.doctor.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.motivo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando citas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">Error: {error}</p>
        <button 
          className="retry-button"
          onClick={() => window.location.reload()}
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Clínica Médica</h2>
          <p>Panel de citas</p>
        </div>
        <nav className="sidebar-nav">
          {/* <Link to="/dashboard" className="nav-item active">
            <span>📅</span> Citas
          </Link> */}
          <Link to="/crear-citas" className="nav-item">
            <span>➕</span> Crear Cita
          </Link>
          {/* <Link to="/cancelar-cita" className="nav-item">
            <span>❌</span> Cancelar Cita
          </Link> */}
          {/* <Link to="/buscar-cita" className="nav-item">
            <span>🔍</span> Buscar Cita
          </Link> */}
          <Link to="/citas" className="nav-item">
            <span>📋</span> Todas las Citas
          </Link>
          <Link to="/citas-manana" className="nav-item">
            <span>📅</span> Citas de Mañana
          </Link>
          <Link to="/doctores" className="nav-item">
            <span>👨‍⚕️</span> Doctores
          </Link>
          {/* <Link to="/pacientes" className="nav-item">
            <span>👩‍⚕️</span> Pacientes
          </Link> */}
          <Link to="/configuracion" className="nav-item">
            <span>⚙️</span> Configuración
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <h1>Gestión de Citas Médicas</h1>
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Buscar por paciente, doctor o motivo..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button>🔍</button>
          </div>
        </header>

        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Citas</h3>
            <p>{citas.length}</p>
          </div>
          <div className="stat-card">
            <h3>Canceladas</h3>
            <p>{citas.filter(c => c.estado === "CANCELADA").length}</p>
          </div>
          <div className="stat-card">
            <h3>Confirmadas</h3>
            <p>{citas.filter(c => c.estado === "CONFIRMADA").length}</p>
          </div>
          <div className="stat-card">
            <h3>Pendientes</h3>
            <p>{citas.filter(c => c.estado === "PENDIENTE").length}</p>
          </div>
        </div>

        <div className="appointments-table-container">
          <div className="table-header">
            <div>Paciente</div>
            <div>Doctor</div>
            <div>Fecha</div>
            <div>Hora</div>
            <div>Motivo</div>
            <div>Estado</div>
            {/* <div>Especialización</div>
            <div>Estado</div>
            <div>Acciones</div> */}
          </div>
          
          {filteredCitas.length > 0 ? (
            filteredCitas.map((cita) => (
              <div key={cita.id} className="table-row">
                <div>{cita.paciente.nombre || 'N/A'}</div>
                <div>{cita.doctor.nombre || 'N/A'}</div>
                <div>{formatDate(cita.fecha)}</div>
                <div>{formatTime(cita.fecha)}</div>
                <div>{cita.motivo}</div>
              
                {/* <div>{cita.doctor.especializacion || 'N/A'}</div> */}
                <div>
                  <span className={`status-badge ${cita.estado.toLowerCase()}`}>
                    {cita.estado.toLowerCase()}
                  </span>
                </div>
                <div className="action-buttons">
                  <button className="btn-icon" title="Editar">✏️</button>
                  {/* <button className="btn-icon" title="Cancelar">❌</button>
                  <button className="btn-icon" title="Ver detalles">👁️</button> */}
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              {searchTerm ? 'No se encontraron citas que coincidan con la búsqueda' : 'No hay citas programadas'}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}