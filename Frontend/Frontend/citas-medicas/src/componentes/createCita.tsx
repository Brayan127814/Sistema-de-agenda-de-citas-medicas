import { crearCita } from "Api/citas.api.";
import { useState } from "react";
import '../styles/crearCitas.css'

// Tipos de servicio que ofrece el consultorio
export enum MOTIVOS {
  Odontologia = "Odontología",
  Pediatria = "Pediatría",
  Cardiologia = "Cardiología",
  Dermatologia = "Dermatología",
  Ginecologia = "Ginecología",
  Oftalmologia = "Oftalmología",
  Traumatologia = "Traumatología"
}

export const CreateCita = () => {
  const [fecha, setFecha] = useState('');
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
        let fechaIso = new Date(fecha).toISOString()
      const cita = await crearCita(fechaIso, motivo);
      setFecha('');
      setMotivo('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : 'Error al crear la cita');
    } finally {
      setLoading(false);
    }
  };

  const minDate = new Date().toISOString().slice(0, 16);

  return (
    <div className="create-cita-container">
      <div className="create-cita-card">
        <div className="create-cita-header">
          <h2>Crear Nueva Cita</h2>
          <p>Complete los datos para programar una nueva cita médica</p>
        </div>

        <form onSubmit={handleSubmit} className="create-cita-form">
          {/* Fecha y Hora */}
          <div className="form-group">
            <label htmlFor="fecha">Fecha y Hora de la Cita:</label>
            <input
              type="datetime-local"
              id="fecha"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              min={minDate}
              required
              className="form-input"
            />
            <small>Seleccione una fecha y hora futura</small>
          </div>

          {/* Motivo de la Cita */}
          <div className="form-group">
            <label htmlFor="motivo">Servicio Médico:</label>
            <select
              id="motivo"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              required
              className="form-select"
            >
              <option value="">-- Seleccione un servicio --</option>
              {Object.values(MOTIVOS).map((motivoOption) => (
                <option key={motivoOption} value={motivoOption}>
                  {motivoOption}
                </option>
              ))}
            </select>
          </div>

          <button 
            type="submit" 
            className="submit-button"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-spinner"></span>
            ) : (
              'Programar Cita'
            )}
          </button>
        </form>

        {error && (
          <div className="error-message">
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            <span>✅</span> ¡Cita creada exitosamente!
          </div>
        )}
      </div>
    </div>
  );
};