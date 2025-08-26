// services/citasService.ts
const API_URL = "http://localhost:4000/citas";

// Interfaces
export interface Doctor {
  id: number;
  nombre: string;
  correo: string;
  estado: string;
  especializacion: string | null;
}

export interface Paciente {
  id: number;
  nombre: string;
  correo: string;
  estado: string;
  especializacion: null;
}

export interface Cita {
  id: number;
  fecha: string;
  motivo: string;
  estado: "CANCELADA" | "PENDIENTE" | "CONFIRMADA";
  doctor: Doctor;
  paciente: Paciente;
}

export interface CrearCitaRequest {
  fecha: string;
  motivo: string;
}

// Utilidades
function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Debes iniciar sesión");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Error ${response.status} en la petición`);
  }

  return response.json();
}

// Servicios principales
export const citasService = {
  // Obtener todas las citas
  async obtenerTodas(): Promise<Cita[]> {
    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      return await handleResponse<Cita[]>(response);
    } catch (error) {
      console.error("Error al obtener citas:", error);
      throw error;
    }
  },

  // Obtener cita por ID
  async obtenerPorId(id: number): Promise<Cita> {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      return await handleResponse<Cita>(response);
    } catch (error) {
      console.error(`Error al obtener cita ${id}:`, error);
      throw error;
    }
  },

  // Crear nueva cita
  async crear(citaData: CrearCitaRequest): Promise<Cita> {
    try {
      const response = await fetch(`${API_URL}/addCitas`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(citaData),
      });

      return await handleResponse<Cita>(response);
    } catch (error) {
      console.error("Error al crear cita:", error);
      throw error;
    }
  },

  // Cancelar cita
  async cancelar(id: number): Promise<Cita> {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
      });

      return await handleResponse<Cita>(response);
    } catch (error) {
      console.error(`Error al cancelar cita ${id}:`, error);
      throw error;
    }
  },

  // Buscar citas por criterios (opcional)
  async buscarPorPaciente(nombrePaciente: string): Promise<Cita[]> {
    try {
      const todasLasCitas = await this.obtenerTodas();
      return todasLasCitas.filter(cita =>
        cita.paciente.nombre.toLowerCase().includes(nombrePaciente.toLowerCase())
      );
    } catch (error) {
      console.error("Error al buscar citas por paciente:", error);
      throw error;
    }
  },

  // Obtener citas por estado
  async obtenerPorEstado(estado: Cita["estado"]): Promise<Cita[]> {
    try {
      const todasLasCitas = await this.obtenerTodas();
      return todasLasCitas.filter(cita => cita.estado === estado);
    } catch (error) {
      console.error(`Error al obtener citas ${estado}:`, error);
      throw error;
    }
  }
};

// Funciones individuales (para compatibilidad con código existente)
export async function obtenerCitas(): Promise<Cita[]> {
  return citasService.obtenerTodas();
}

export async function citaByID(id: number): Promise<Cita> {
  return citasService.obtenerPorId(id);
}

export async function crearCita(fecha: string, motivo: string): Promise<Cita> {
  return citasService.crear({ fecha, motivo });
}

export async function cancelarCita(id: number): Promise<Cita> {
  return citasService.cancelar(id);
}