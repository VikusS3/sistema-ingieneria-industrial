import { SilabusTableProps } from "@/src/app/types";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

export const TableSilabus: React.FC<SilabusTableProps> = ({
  silabus,
  onSilabusChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    { field: "id_programa", headerName: "PROGRAMA", width: 350 },
    { field: "ciclo", headerName: "CICLO", width: 100 },
    { field: "id_docente", headerName: "DOCENTE", width: 150 },
    { field: "id_semestre", headerName: "SEMESTRE", width: 150 },
    { field: "id_curso", headerName: "CURSO", width: 250 },
    {
      field: "pdf_path",
      headerName: "PDF",
      width: 200,
      renderCell: (params) => (
        <a
          target="_blank"
          href={params.value as string}
          className="hover:underline text-blue-500"
        >
          Ver PDF
        </a>
      ),
    },
    {
      field: "actions",
      headerName: "Acciones",
      width: 200,
      renderCell: (params) => (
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
      ),
    },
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
