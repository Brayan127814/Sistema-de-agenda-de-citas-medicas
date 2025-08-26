import { cancelarCita, obtenerCitas } from "Api/citas.api.";
import { useState, useEffect } from "react";
import { Cita } from "Api/citas.api.";
import '../styles/citas.css'

export function Citas() {
    const [citas, setCitas] = useState<Cita[]>([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);
    const [cancelingId, setCancelingId] = useState<number | null>(null);

    // Cargar las citas 
    useEffect(() => {
        const fetchCitas = async () => {
            try {
                setLoading(true);
                const response = await obtenerCitas();
                setCitas(response);
            } catch (error) {
                console.error(error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchCitas();
    }, []);

    const handleCancelarCita = async (id: number) => {
        setCancelingId(id);
        try {
            await cancelarCita(id);
            setCitas((prev) => prev.map((c) => 
                c.id === id ? { ...c, estado: 'CANCELADA' } : c
            ));
        } catch (error) {
            console.error(error);
            alert('Error al cancelar la cita');
        } finally {
            setCancelingId(null);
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

    if (loading) {
        return (
            <div className="citas-loading">
                <div className="loading-spinner"></div>
                <p>Cargando citas...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="citas-error">
                <h2>⚠️ Error al cargar las citas</h2>
                <p>No se pudieron cargar las citas. Por favor, intenta nuevamente.</p>
                <button onClick={() => window.location.reload()} className="retry-button">
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <div className="citas-container">
            <div className="citas-header">
                <h1>📅 Tus Citas Médicas</h1>
                <p className="citas-count">{citas.length} cita{citas.length !== 1 ? 's' : ''} programada{citas.length !== 1 ? 's' : ''}</p>
            </div>

            {citas.length === 0 ? (
                <div className="no-citas">
                    <h3>No tienes citas programadas</h3>
                    <p>Agenda tu primera cita médica para comenzar</p>
                </div>
            ) : (
                <div className="citas-grid">
                    {citas.map((cita) => (
                        <div key={cita.id} className={`cita-card ${cita.estado.toLowerCase()}`}>
                            <div className="cita-header">
                                <h3 className="cita-motivo">{cita.motivo}</h3>
                                <span className={`cita-status ${cita.estado.toLowerCase()}`}>
                                    {cita.estado}
                                </span>
                            </div>

                            <div className="cita-details">
                                <div className="detail-item">
                                    <span className="detail-label">📅 Fecha:</span>
                                    <span className="detail-value">{formatFecha(cita.fecha)}</span>
                                </div>
                                
                                <div className="detail-item">
                                    <span className="detail-label">👨‍⚕️ Doctor:</span>
                                    <span className="detail-value">{cita.doctor.nombre}</span>
                                </div>
                                
                                <div className="detail-item">
                                    <span className="detail-label">👤 Paciente:</span>
                                    <span className="detail-value">{cita.paciente.nombre}</span>
                                </div>
                                
                                <div className="detail-item">
                                    <span className="detail-label">🏥 Especialidad:</span>
                                    <span className="detail-value">{cita.doctor.especializacion}</span>
                                </div>
                            </div>

                            <div className="cita-actions">
                                <button 
                                    onClick={() => handleCancelarCita(cita.id)}
                                    disabled={cita.estado === 'CANCELADA' || cancelingId === cita.id}
                                    className={`cancel-button ${cita.estado === 'CANCELADA' ? 'disabled' : ''}`}
                                >
                                    {cancelingId === cita.id ? (
                                        <span className="button-loading"></span>
                                    ) : (
                                        'Cancelar Cita'
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}