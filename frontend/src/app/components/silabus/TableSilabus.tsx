import { SilabusTableProps } from "@/src/app/types/Silabus";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableSilabus: React.FC<SilabusTableProps> = ({
  silabus,
  onSilabusChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("id_programa", "PROGRAMA", 320),
    createColumn("ciclo", "CICLO", 80),
    createColumn("id_docente", "DOCENTE", 150),
    createColumn("id_semestre", "SEMESTRE", 120),
    createColumn("id_curso", "CURSO", 250),
    createColumn("pdf_path", "PDF", 100, (params) => (
      <a
        target="_blank"
        href={params.value as string}
        className="hover:underline text-blue-500"
      >
        Ver PDF
      </a>
    )),
    createColumn("actions", "Acciones", 200, (params) => (
      <div className="flex items-center justify-center space-x-2">
        <button
          onClick={() => onSilabusChange(params.row.id_silabus)}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          <Pencil size={20} />
        </button>
        <button
          onClick={() => handleDelete(params.row.id_silabus)}
          className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          <Trash2 size={20} />
        </button>
      </div>
    )),
  ];

  const rows = silabus.map((silabus) => ({
    id: silabus.id_silabus,
    id_programa: silabus.programa.nombre,
    ciclo: silabus.curso.ciclo,
    id_docente: silabus.docente.nombre,
    id_semestre: silabus.semestre.nombre,
    id_curso: silabus.curso.nombre,
    pdf_path: silabus.pdf_url,
    id_silabus: silabus.id_silabus,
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
