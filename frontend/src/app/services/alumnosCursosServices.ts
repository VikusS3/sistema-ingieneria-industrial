/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../lib/axiosConfig";
import { getToken } from "../lib/auth";
import { downloadBlob } from "../lib/donwloadBlod";

export type GenerarReportePayload = {
  matriculados: File;
  cursos: File;
};

export type FusionPayload = {
  cursos: File;
  usuarios: File;
};

export async function generarReporteAlumnosCursos({
  matriculados,
  cursos,
}: GenerarReportePayload) {
  try {
    const token = getToken();

    const form = new FormData();
    form.append("matriculados", matriculados);
    form.append("cursos", cursos);

    const response = await api.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/reporte-alumnos-cursos`,
      form,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        responseType: "blob",
      }
    );

    const cd = response.headers["content-disposition"] as string | undefined;
    const fallback = "reporte_alumnos_cursos.xlsx";
    const filename = cd?.match(/filename="?([^"]+)"?/)?.[1] ?? fallback;

    downloadBlob(response.data, filename);
  } catch (error: any) {
    console.error("Error al generar el reporte de alumnos y cursos:", error);
    throw error;
  }
}

export async function generarFusionCursosUsuarios({
  cursos,
  usuarios,
}: FusionPayload) {
  const token = getToken();

  const form = new FormData();
  form.append("cursos", cursos);
  form.append("usuarios", usuarios);

  const response = await api.post(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/fusion-cursos-usuarios`,
    form,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
      responseType: "blob",
    }
  );

  const cd = response.headers["content-disposition"] as string | undefined;
  const fallback = "fusion_cursos_usuarios.xlsx";
  const filename = cd?.match(/filename="?([^"]+)"?/)?.[1] ?? fallback;

  downloadBlob(response.data, filename);
}
