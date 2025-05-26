/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { generateBackup, listBackups } from "@/src/app/services/backupServices";
import { useState } from "react";

export default function BackupPage() {
  const queryClient = useQueryClient();
  const [loadingMessage, setLoadingMessage] = useState("");

  const {
    data: backups,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["backups"],
    queryFn: listBackups,
  });

  const mutation = useMutation({
    mutationFn: generateBackup,
    onMutate: () => {
      setLoadingMessage("Generando backup...");
    },
    onSuccess: () => {
      setLoadingMessage("");
      queryClient.invalidateQueries({ queryKey: ["backups"] });
    },
    onError: () => {
      setLoadingMessage("");
    },
  });

  const handleDownload = (filePath: string) => {
    // Esto depende de cómo configuraste el backend
    const url = `http://localhost:8000${filePath}`;
    window.open(url, "_blank");
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-white">Respaldo del sistema</h1>

      <button onClick={() => mutation.mutate()} disabled={mutation.isPending}>
        {mutation.isPending ? "Generando..." : "Generar backup"}
      </button>

      {loadingMessage && (
        <p className="text-sm text-gray-300">{loadingMessage}</p>
      )}

      {isLoading ? (
        <p className="text-gray-300">Cargando backups...</p>
      ) : isError ? (
        <p className="text-red-400">Error al cargar backups</p>
      ) : (
        <div className="space-y-2">
          {backups.length === 0 ? (
            <p className="text-gray-400">No hay backups disponibles.</p>
          ) : (
            backups.map((file: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between bg-background-800 p-3 rounded-xl border border-background-700"
              >
                <span className="text-white">{file.name}</span>
                <button
                  onClick={() => handleDownload(file.url)}
                  className="text-sm"
                >
                  Descargar
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
