/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // Cambia esta URL según el backend
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Función para descargar PDF
export const downloadPDF = async (url: string, filename = "reporte.pdf") => {
  try {
    const token = localStorage.getItem("token");
    const response = await api.get(url, {
      responseType: "blob", // Manejar el PDF como un archivo blob
      headers: {
        Authorization: `Bearer ${token}`, // Agregar el token a los encabezados
      },
    });

    // Crear URL para el archivo
    const urlBlob = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = urlBlob;
    link.setAttribute("download", filename); // Nombre del archivo
    document.body.appendChild(link);
    link.click();
  } catch (error) {
    console.error("Error al descargar el PDF:", error);
  }
};

export const fetchPDFPreview = async (url: string) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`http://localhost:8000/api/${url}`, {
      responseType: "blob",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Crear URL para el archivo PDF y devolverla para mostrarla en el visor
    const pdfUrl = window.URL.createObjectURL(new Blob([response.data]));
    return pdfUrl;
  } catch (error: any) {
    if (error.response) {
      // El servidor respondió con un código de error (ej. 404, 500, etc.)
      return {
        message: error.response.data?.message || "Error desconocido",
        status: error.response.status,
      };
    } else if (error.request) {
      // No se recibió respuesta del servidor
      return {
        message:
          "No se pudo establecer conexión con el servidor. Verifica tu conexión.",
        status: 0,
      };
    } else {
      // Otro tipo de error
      return {
        message: "Ocurrió un error inesperado. Por favor, intenta de nuevo.",
        status: 0,
      };
    }
  }
};

export const uploadExcel = async (url: string, file: File) => {
  try {
    const formData = new FormData();
    const token = localStorage.getItem("token");
    formData.append("archivo", file);

    const response = await api.post(
      `http://localhost:8000/api/${url} `,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response;
  } catch (error: any) {
    if (error.response) {
      return {
        message: error.response.data?.message || "Error desconocido",
        status: error.response.status,
      };
    } else if (error.request) {
      return {
        message:
          "No se pudo establecer conexión con el servidor. Verifica tu conexión.",
        status: 0,
      };
    } else {
      return {
        message: "Ocurrió un error inesperado. Por favor, intenta de nuevo.",
        status: 0,
      };
    }
  }
};

export default api;
