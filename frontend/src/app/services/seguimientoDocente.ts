import api from "../lib/axiosConfig";
import { SeguimientoDocente } from "../types/SeguimientoDocenteType";
import { handleError } from "../utils/errorHandler";

// Obtener todos los seguimientos
export const getAllSeguimientos = async (): Promise<SeguimientoDocente[]> => {
    try {
        const response = await api.get("/seguimiento-docente");
        return response.data;
    } catch (error) {
        throw handleError(error);
    }
};

// Obtener un seguimiento específico por ID
export const getSeguimientoById = async (id: number): Promise<SeguimientoDocente> => {
    try {
        const response = await api.get(`/seguimiento-docente/${id}`);
        return response.data;
    } catch (error) {
        throw handleError(error);
    }
};

// Crear un nuevo seguimiento
export const createSeguimiento = async (id_docente: number, id_curso: number): Promise<SeguimientoDocente> => {
    try {
        const response = await api.post("/seguimiento-docente", { id_docente, id_curso });
        return response.data;
    } catch (error) {
        throw handleError(error);
    }
};

// Actualizar una clase específica dentro del seguimiento
export const updateClase = async (
    id: number,
    numero_clase: number,
    data: Partial<{ asistencia: boolean; material_subido: boolean; clase_grabada: boolean; observaciones: string }>
): Promise<SeguimientoDocente> => {
    try {
        const response = await api.put(`/seguimiento-docente/${id}/clase/${numero_clase}`, data);
        return response.data;
    } catch (error) {
        throw handleError(error);
    }
};

//Actualizar un registro
export const updateRegistroSeguimiento = async (id: number, data: Partial<SeguimientoDocente>): Promise<SeguimientoDocente> => {
    try {
        const response = await api.put(`/seguimiento-docente/${id}`, data);
        return response.data;
    } catch (error) {
        throw handleError(error);
    }
};

// Eliminar un seguimiento
export const deleteSeguimiento = async (id: number): Promise<void> => {
    try {
        await api.delete(`/seguimiento-docente/${id}`);
    } catch (error) {
        throw handleError(error);
    }
};