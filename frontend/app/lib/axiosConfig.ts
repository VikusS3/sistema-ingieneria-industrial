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
  } catch (error) {
    console.error("Error al obtener el PDF para vista previa:", error);
    return null;
  }
};

export default api;
