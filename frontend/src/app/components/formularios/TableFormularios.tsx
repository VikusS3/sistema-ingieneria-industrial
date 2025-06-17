"use client";
import { FormularioTableProps } from "@/src/app/types/Formulario";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import {
  ChartArea,
  GraduationCap,
  Pencil,
  Plus,
  ShieldBan,
} from "lucide-react";
import { createColumn } from "@/src/app/utils/createColumns";
import { useNavigateTo } from "../../utils/navigationUtils";

const FormularioTable: React.FC<FormularioTableProps> = ({
  formularios,
  handleDelete,
  onFormularioChange,
}) => {
  const { navigateTo } = useNavigateTo();

  const handleNavigateToEstadisticas = (formularioId: number) => {
    navigateTo(`/paginas/encuestas/estadisticas/?id=${formularioId}`);
  };
  const handleNavigateToDesempenoDocente = (formularioId: number) => {
    navigateTo(`/paginas/encuestas/estadisticas-desempeno/?id=${formularioId}`);
  };
  const handleNavigateToRespuestas = (formularioId: number) => {
    navigateTo(`/paginas/encuestas/respuestas-encuesta/?id=${formularioId}`);
  };
  const columns: GridColDef[] = [
    createColumn("nombre", "NOMBRE", 300),
    createColumn("descripcion", "DESCRIPCIÓN", 200),
    createColumn("creado_por", "CREADO POR", 150),
    createColumn("estado", "ESTADO", 150),
    createColumn("acciones", "ACCIONES", 280, (params) => (
      <div className="flex space-x-2 justify-center items-center">
        <button
          onClick={() => handleNavigateToRespuestas(params.row.id)}
          className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
          title="Agregar Preguntas"
        >
          <Plus size={20} />
        </button>
        <button
          onClick={() => handleNavigateToEstadisticas(params.row.id)}
          className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
          title="Ver Estadísticas"
        >
          <ChartArea size={20} />
        </button>
        <button
          onClick={() => handleNavigateToDesempenoDocente(params.row.id)}
          className="bg-orange-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
          title="Ver Desempeño Docente"
        >
          <GraduationCap size={20} />
        </button>
        <button
          className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
          onClick={() => onFormularioChange(params.row.id)}
          title="Editar Formulario"
        >
          <Pencil size={20} />
        </button>
        <button
          className={`px-3 py-2 rounded ${
            params.row.estado === "Activo"
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"
          }`}
          onClick={() =>
            params.row.estado === "Activo" && handleDelete(params.row.id)
          }
          disabled={params.row.estado !== "Activo"}
          title="Terminar Encuesta"
        >
          <ShieldBan size={20} />
        </button>
      </div>
    )),
  ];

  const rows = formularios.map((formulario) => ({
    ...formulario,
    id: formulario.id,
    estado:
      formulario.estado === 1
        ? "Activo"
        : formulario.estado === 0
        ? "Inactivo"
        : formulario.estado,
  }));

  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        getRowClassName={(params) =>
          params.row.estado === "Activo" ? "active-row" : "inactive-row"
        }
        sx={{
          "& .active-row": { backgroundColor: "#fdfdfd" },
          "& .inactive-row": {
            backgroundColor: "#fc8698",
            ":hover": { backgroundColor: "#fc8698" },
          },
        }}
        pageSizeOptions={[7, 12, 18, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default FormularioTable;
