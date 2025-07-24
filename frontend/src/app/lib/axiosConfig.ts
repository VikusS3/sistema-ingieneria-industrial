/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

//recordar cambar esto por la url de tu backend
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const getToken = () => localStorage.getItem("token");
const getRefreshToken = () => localStorage.getItem("refresh_token");

api.interceptors.request.use(
  async (config) => {
    if (typeof window !== "undefined") {
      const token = getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar la expiración del token
api.interceptors.response.use(
  (response) => response, // Pasar las respuestas exitosas
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = getRefreshToken();
      if (refreshToken) {
        try {
          // Solicita un nuevo token usando el refresh token
          const { data } = await axios.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/refresh-token`,
            { refresh_token: refreshToken }
          );

          // Guarda los nuevos tokens
          localStorage.setItem("token", data.token);
          localStorage.setItem("refresh_token", data.refresh_token);

          // Reintenta la petición original con el nuevo token
          api.defaults.headers.Authorization = `Bearer ${data.token}`;
          originalRequest.headers.Authorization = `Bearer ${data.token}`;
          return api(originalRequest);
        } catch (refreshError) {
          // Si falla el refresh, cierra sesión
          localStorage.removeItem("token");
          localStorage.removeItem("refresh_token");
          window.location.href = "/";
          return Promise.reject(refreshError);
        }
      }
    }
    return Promise.reject(error);
  }
);

// Función para descargar PDF
export const downloadPDF = async (url: string, filename = "reporte.pdf") => {
  try {
    const token = getToken();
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
    const token = getToken();
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}`,
      {
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Crear URL para el archivo PDF y devolverla para mostrarla en el visor
    const pdfUrl = window.URL.createObjectURL(new Blob([response.data]));
    return pdfUrl;
  } catch (error: any) {
    if (error.response) {
      console.error("Error al obtener la vista previa del PDF:", error);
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

export const uploadExcel = async (url: string, formData: FormData) => {
  try {
    const token = getToken();

    const response = await api.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
        timeout: 300000, // Tiempo de espera máximo de 300 segundos (300000 ms)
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

export const downloadExcel = async (url: string) => {
  try {
    const token = getToken();
    const response = await api.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}`,
      {
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Crear URL para el archivo
    const urlBlob = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = urlBlob;
    link.setAttribute("download", "notas.xlsx"); // Nombre del archivo
    document.body.appendChild(link);
    link.click();
  } catch (error) {
    console.error("Error al descargar el archivo:", error);
  }
};

export const downloadExcelReporte = async (
  url: string,
  filename = "reporte.xlsx",
  semestre?: number
) => {
  try {
    const token = getToken();
    const params = new URLSearchParams();

    if (semestre) {
      params.append("semestre", semestre.toString());
    }

    const response = await api.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}?${params.toString()}`,
      {
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Crear URL para el archivo
    const urlBlob = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = urlBlob;
    link.setAttribute("download", filename); // Nombre del archivo
    document.body.appendChild(link);
    link.click();
  } catch (error) {
    console.error("Error al descargar el archivo:", error);
  }
};

export default api;
