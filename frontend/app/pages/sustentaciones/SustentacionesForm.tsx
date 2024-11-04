"use client";
import { useSustentacionesForm } from "@/app/hooks/Sustentaciones/useSustentacionesForm";
import { useEffect, useState } from "react";

interface SustentacionesFormProps {
  sustentacionId?: number;
  onSustentacionChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function SustentacionesForm({
  sustentacionId,
  onSustentacionChange,
  onSubmitSuccess,
}: SustentacionesFormProps) {
  const {
    nombre_sustentador,
    grado_sustentar,
    mencion,
    nombre_tesis,
    jurado_examinador_1,
    jurado_examinador_2,
    asesor,
    jurado_presidente,
    dia,
    hora,
    lugar,
    estado,
    docentes,
    loading,
    setNombreSustentador,
    setGradoSustentar,
    setMencion,
    setAsesor,
    setJuradoPresidente,
    setJuradoExaminador1,
    setJuradoExaminador2,
    setNombreTesis,
    setDia,
    setHora,
    setLugar,
    setEstado,
    handleCancel,
    handleSubmit,
  } = useSustentacionesForm(
    sustentacionId,
    onSustentacionChange,
    onSubmitSuccess
  );

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm block mb-1">Nombre Sustentador</label>
            <input
              type="text"
              value={nombre_sustentador}
              onChange={(e) => setNombreSustentador(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Grado a Sustentar</label>

            <select
              value={grado_sustentar}
              onChange={(e) => setGradoSustentar(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              <option value="Doctorado">Doctorado</option>
              <option value="Magister">Magister</option>
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Mención</label>
            <select
              value={mencion}
              onChange={(e) => setMencion(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              <option value="Ingieneria Industrial">
                Ingieneria Industrial
              </option>
              <option value="Direccion de Empresas">
                Direccion de Empresas
              </option>
              <option value="Supply Chain Management">
                Supply Chain Management
              </option>
              <option value="Prevención de Riesgos Laborales y Ambientales">
                Prevención de Riesgos Laborales y Ambientales
              </option>
              <option value="Gerencia de Empresas">Gerencia de Empresas</option>
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Nombre Tesis</label>
            <input
              type="text"
              value={nombre_tesis}
              onChange={(e) => setNombreTesis(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Jurado Presidente</label>
            <select
              value={jurado_presidente}
              onChange={(e) => setJuradoPresidente(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              {docentes.map((docente) => (
                <option key={docente.id_docente} value={docente.id_docente}>
                  {docente.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Jurado Examinador 1</label>
            <select
              value={jurado_examinador_1}
              onChange={(e) => setJuradoExaminador1(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              {docentes.map((jurado) => (
                <option key={jurado.id_docente} value={jurado.id_docente}>
                  {jurado.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Jurado Examinador 2</label>
            <select
              value={jurado_examinador_2}
              onChange={(e) => setJuradoExaminador2(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              {docentes.map((jurado) => (
                <option key={jurado.id_docente} value={jurado.id_docente}>
                  {jurado.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Asesor</label>
            <select
              value={asesor}
              onChange={(e) => setAsesor(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              {docentes.map((asesor) => (
                <option key={asesor.id_docente} value={asesor.id_docente}>
                  {asesor.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Día</label>
            <input
              type="date"
              value={dia}
              onChange={(e) => setDia(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Hora</label>
            <input
              type="time"
              step={1}
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Lugar</label>
            <input
              type="text"
              value={lugar}
              onChange={(e) => setLugar(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Estado</label>
            <select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">Seleccionar</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Aprobado">Aprobado</option>
              <option value="Desaprobado">Desaprobado</option>
            </select>
          </div>
        </div>
        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {loading ? "Guardando..." : "Guardar"}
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
    </div>
  );
}
