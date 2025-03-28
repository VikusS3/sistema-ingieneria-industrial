import { ActividadTableProps } from "../../types/Actividad";
import { FileText, Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableActividad: React.FC<ActividadTableProps> = ({
  actividades,
  handleDelete,
  handleDownloadFichaEvidencia,
  onActividadChange,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombre_empleado", "NOMBRE", 200),
    createColumn("descripcion", "DESCRIPCIÓN", 200),
    createColumn("fecha_actividad", "FECHA", 200),
    createColumn("tipo_actividad", "TIPO", 200),
    createColumn("responsable_supervision", "RESPONSABLE", 150),
    createColumn("observaciones", "OBSERVACIONES", 180),
    createColumn("evidencia_enlace", "ENLACE", 120, (params) => (
      <a
        target="_blank"
        href={params.value as string}
        className="hover:underline text-blue-500"
      >
        Ver Enlace
      </a>
    )),
    createColumn("evidencia_pdf", "PDF", 120, (params) => {
      return params.value ? (
        <a
          target="_blank"
          href={params.value as string}
          className="hover:underline text-blue-500"
        >
          Ver PDF
        </a>
      ) : (
        <span>-</span>
      );
    }),
    createColumn("evidencia_imagen", "IMAGEN", 120, (params) =>
      params.value ? (
        <a
          target="_blank"
          href={params.value as string}
          className="hover:underline text-blue-500"
        >
          Ver Imagen
        </a>
      ) : (
        <span>-</span>
      )
    ),
    createColumn("estado", "ESTADO", 120),
    createColumn("actions", "Acciones", 200, (params) => (
      <div className="flex items-center justify-center space-x-2">
        <button
          title="Editar Actividad"
          onClick={() => onActividadChange(params.row.id)}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          <Pencil size={20} />
        </button>
        <button
          title="Eliminar Actividad"
          onClick={() => handleDelete(params.row.id)}
          className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          <Trash2 size={20} />
        </button>
        <button
          title="Descargar Ficha de Evidencia"
          onClick={() =>
            handleDownloadFichaEvidencia(
              params.row.id,
              params.row.nombre_empleado,
              params.row.fecha_actividad
            )
          }
          className="p-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          <FileText size={20} />
        </button>
      </div>
    )),
  ];

  const rows = actividades.map((actividad) => ({
    id: actividad.id,
    nombre_empleado: actividad.nombre_empleado,
    descripcion: actividad.descripcion,
    fecha_actividad: actividad.fecha_actividad,
    tipo_actividad: actividad.tipo_actividad,
    responsable_supervision: actividad.responsable_supervision,
    observaciones: actividad.observaciones,
    evidencia_enlace: actividad.evidencia_enlace,
    evidencia_pdf: actividad.pdf_url,
    evidencia_imagen: actividad.imagen_url,
    estado: actividad.estado,
  }));

  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        sx={{
          "& .active-row": {
            backgroundColor: "#fdfdfd", // Verde para filas activas
          },
          "& .inactive-row": {
            backgroundColor: "#ffe0e0", // Rojo para filas inactivas
            "&:hover": {
              backgroundColor: "#ffe0e0", // Evita que el hover cambie el color
              cursor: "not-allowed", // Cambia el cursor para indicar que está deshabilitado
            },
          },
        }}
        pageSizeOptions={[7, 14, 21]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
