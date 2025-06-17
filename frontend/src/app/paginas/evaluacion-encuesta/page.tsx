// "use client";

// import { useEncuestas } from "@/src/app/hooks/Encuesta/useEncuesta";
// import EncuestaList from "../../components/encuesta/EncuestaList";

// export default function EncuestasPage() {
//   const {
//     handleFileChange,
//     handleSubmit,
//     file,
//     encuestas,
//     loading,
//     refetchEncuestas,
//   } = useEncuestas();

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-4">Subir Encuestas</h1>

//       <form onSubmit={handleSubmit} className="mb-6 flex items-center gap-4">
//         <input
//           type="file"
//           accept=".xlsx,.xls"
//           onChange={handleFileChange}
//           className="block border p-2 rounded bg-white"
//         />
//         <button
//           type="submit"
//           disabled={loading || !file}
//           className="bg-primary text-white px-4 py-2 rounded disabled:opacity-50"
//         >
//           {loading ? "Subiendo..." : "Subir Excel"}
//         </button>
//       </form>

//       <h2 className="text-xl font-semibold mb-2">Listado de encuestas</h2>
//       <div className="overflow-auto rounded border">
//         <EncuestaList encuestas={encuestas} />
//       </div>
//       <button
//         onClick={refetchEncuestas}
//         className="bg-primary text-white px-4 py-2 rounded mt-4"
//       >
//         Refetch Encuestas
//       </button>
//     </div>
//   );
// }
