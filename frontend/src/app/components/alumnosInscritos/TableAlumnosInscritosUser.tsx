import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { AlumnosInscritosTableProps } from "@/src/app/types";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("nro", "Nro", 70),
  // createColumn("facultad", "Facultad", 150),
  createColumn("programa", "Programa", 150),
  createColumn("semestre", "Semestre", 150),
  createColumn("codigo_postulante", "Código Postulante", 150),
  createColumn("apellido_paterno", "Apellido Paterno", 150),
  createColumn("apellido_materno", "Apellido Materno", 150),
  createColumn("nombres", "Nombres", 150),
  createColumn("nro_documento", "Nro Documento", 150),
  createColumn("nro_secuencia", "Nro Secuencia", 150),
  createColumn("telefono_fijo", "Teléfono Fijo", 150),
  createColumn("telefono_celular", "Teléfono Celular", 150),
  createColumn("correo_electronico", "Correo Electrónico", 150),
  createColumn("fecha_nacimiento", "Fecha de Nacimiento", 150),
  createColumn("pais", "País", 150),
  createColumn("sexo", "Sexo", 150),
  createColumn("estado_civil", "Estado Civil", 150),
  createColumn("domicilio", "Domicilio", 150),
  createColumn("bachiller", "Bachiller", 150),
  createColumn("universidad_bachiller", "Universidad Bachiller", 150),
  createColumn("año_bachiller", "Año Bachiller", 150),
  createColumn("magister", "Magister", 150),
  createColumn("universidad_magister", "Universidad Magister", 150),
  createColumn("año_magister", "Año Magister", 150),
  createColumn("centro_laboral", "Centro Laboral", 150),
  createColumn("cargo_actual", "Cargo Actual", 150),
  createColumn("año_cargo", "Año Cargo", 150),
  createColumn("fecha_hora_inscripcion", "Fecha y Hora de Inscripción", 150),
  createColumn("ap_casada", "Ap. Casada", 150),
  createColumn("discapacidad", "Discapacidad", 150),
];

const PostulantesTable: React.FC<AlumnosInscritosTableProps> = ({
  alumnosInscritos,
}) => {
  const rows = alumnosInscritos.map((alumno, index) => ({
    id: index + 1,
    nro: index + 1,
    // facultad: alumno.facultad,
    programa: alumno.programa,
    semestre: alumno.semestre,
    codigo_postulante: alumno.codigo_postulante,
    apellido_paterno: alumno.apellido_paterno,
    apellido_materno: alumno.apellido_materno,
    nombres: alumno.nombres,
    nro_documento: alumno.nro_documento,
    nro_secuencia: alumno.nro_secuencia,
    telefono_fijo: alumno.telefono_fijo,
    telefono_celular: alumno.telefono_celular,
    correo_electronico: alumno.correo_electronico,
    fecha_nacimiento: alumno.fecha_nacimiento,
    pais: alumno.pais,
    sexo: alumno.sexo,
    estado_civil: alumno.estado_civil,
    domicilio: alumno.domicilio,
    bachiller: alumno.bachiller,
    universidad_bachiller: alumno.universidad_bachiller,
    año_bachiller: alumno.año_bachiller,
    magister: alumno.magister,
    universidad_magister: alumno.universidad_magister,
    año_magister: alumno.año_magister,
    centro_laboral: alumno.centro_laboral,
    cargo_actual: alumno.cargo_actual,
    año_cargo: alumno.año_cargo,
    fecha_hora_inscripcion: alumno.fecha_hora_inscripcion,
    ap_casada: alumno.ap_casada,
    discapacidad: alumno.discapacidad,
    tipo_discapacidad: alumno.tipo_discapacidad,
  }));

  return (
    <div style={{ height: 650, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
        }}
        pageSizeOptions={[5, 10, 20]}
        pagination
        sx={{
          "& .MuiDataGrid-row": {
            backgroundColor: "#f9f9f9", // Color de las filas
            "&:nth-of-type(even)": {
              backgroundColor: "#f0f0f0", // Color alterno para filas pares
            },
            "&:hover": {
              backgroundColor: "#d3d3d3", // Color al pasar el cursor
            },
          },
        }}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default PostulantesTable;
