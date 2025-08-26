import { Cita ,citaByID } from "Api/citas.api.";
import { useState } from "react";
import '../styles/buscarCita.css'
const BuscarCita = () => {
  const [idCita, setIdCita] = useState('');
  const [cita, setCita] = useState<Cita | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idCita) return;
    
    setLoading(true);
    setError('');
    setCita(null);
    
    try {
      const citaEncontrada = await citaByID(Number(idCita));
      setCita(citaEncontrada);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al buscar la cita');
    } finally {
      setLoading(false);
    }
  };

  const formatFecha = (fechaISO: string) => {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="search-container">
      <h2>Buscar Cita Médica</h2>
      
      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-group">
          <label htmlFor="idCita">Número de Cita (ID):</label>
          <div className="input-with-button">
            <input
              type="number"
              id="idCita"
              value={idCita}
              onChange={(e) => setIdCita(e.target.value)}
              placeholder="Ej: 123"
              min="1"
            />
            <button 
              type="submit" 
              disabled={loading} 
              className="search-button"
            >
              {loading ? (
                <span className="loading-spinner"></span>
              ) : (
                'Buscar'
              )}
            </button>
          </div>
        </div>
      </form>

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      {cita && (
        <div className="cita-card">
          <div className="cita-header">
            <h3>Cita #{cita.id}</h3>
            <span className={`status-badge ${cita.estado.toLowerCase()}`}>
              {cita.estado}
            </span>
          </div>

          <div className="cita-body">
            <div className="cita-section">
              <h4>Información General</h4>
              <div className="detail-row">
                <span className="detail-label">Fecha y Hora:</span>
                <span className="detail-value">{formatFecha(cita.fecha)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Motivo:</span>
                <span className="detail-value">{cita.motivo}</span>
              </div>
            </div>

            <div className="cita-section">
              <h4>Paciente</h4>
              <div className="detail-row">
                <span className="detail-label">Nombre:</span>
                <span className="detail-value">{cita.paciente.nombre}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">
                  <a href={`mailto:${cita.paciente.correo}`}>
                    {cita.paciente.correo}
                  </a>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Estado:</span>
                <span className="detail-value capitalize">
                  {cita.paciente.estado}
                </span>
              </div>
            </div>

            <div className="cita-section">
              <h4>Doctor</h4>
              <div className="detail-row">
                <span className="detail-label">Nombre:</span>
                <span className="detail-value">{cita.doctor.nombre}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Especialidad:</span>
                <span className="detail-value">{cita.doctor.especializacion}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">
                  <a href={`mailto:${cita.doctor.correo}`}>
                    {cita.doctor.correo}
                  </a>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Estado:</span>
                <span className="detail-value capitalize">
                  {cita.doctor.estado}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuscarCita;