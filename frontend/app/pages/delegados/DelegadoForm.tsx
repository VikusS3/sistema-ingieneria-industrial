"use client";

import { useDelegadoForm } from "@/app/hooks/Delegados/useDelegadoForm";

interface DelegadoFormProps {
  delegadoId?: number; // Para distinguir entre crear y editar
  onDelegadoChange: (id?: number) => void; // Prop para notificar al padre que se cambió el delegado
}

const DelegadoForm: React.FC<DelegadoFormProps> = ({
  delegadoId,
  onDelegadoChange,
}) => {
  const {
    dni,
    email,
    handleCancel,
    handleSubmit,
    semestre,
    nombre,
    setDni,
    setEmail,
    setNombre,
    setTelefono,
    telefono,
    //fetchDataSemestres,
    loadSemestres,
    setSemestre,
  } = useDelegadoForm(delegadoId, onDelegadoChange);

  console.log(loadSemestres);
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="dni">DNI</label>
        <input
          type="text"
          id="dni"
          value={dni}
          onChange={(e) => {
            const dniValue = e.target.value;
            // Validar que solo acepte números y que el máximo sean 8 dígitos
            if (/^\d{0,8}$/.test(dniValue)) {
              setDni(dniValue);
            }
          }}
          required
          className="w-full p-2 border border-gray-400 rounded"
          maxLength={8} // Limitar el input a 8 dígitos en HTML
          placeholder="8 dígitos"
        />
        {dni.length > 0 && dni.length < 8 && (
          <p className="text-red-500">El DNI debe tener 8 dígitos</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="telefono">Teléfono</label>
        <input
          type="text"
          id="telefono"
          value={telefono}
          onChange={(e) => {
            const telefonoValue = e.target.value;
            // Validar que solo acepte números y que el máximo sean 9 dígitos
            if (/^\d{0,9}$/.test(telefonoValue)) {
              setTelefono(telefonoValue);
            }
          }}
          required
          className="w-full p-2 border border-gray-400 rounded"
          maxLength={9} // Limitar el input a 9 dígitos en HTML
          placeholder="9 dígitos"
        />
        {telefono.length > 0 && telefono.length < 9 && (
          <p className="text-red-500">El teléfono debe tener 9 dígitos</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="semestre">Semestre</label>
        <select
          id="semestre"
          value={semestre}
          onChange={(e) => setSemestre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        >
          <option value="">Selecciona un semestre</option>
          {loadSemestres.map((semestre) => (
            <option key={semestre.id_semestre} value={semestre.nombre}>
              {semestre.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>

      <div className="flex gap-4 ">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Guardar
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default DelegadoForm;
