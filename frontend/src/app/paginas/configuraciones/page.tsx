/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { BackToDashboard } from "../../components/backButtons/BackToDashboard";
import AuthGuard from "../../components/ui/AuthGuard";

//import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
//import { generateBackup, listBackups } from "@/src/app/services/backupServices";
//import { useState } from "react";
export default function BackupPage() {
  // const queryClient = useQueryClient();
  // const [loadingMessage, setLoadingMessage] = useState("");

  // const {
  //   data: backups,
  //   isLoading,
  //   isError,
  // } = useQuery({
  //   queryKey: ["backups"],
  //   queryFn: listBackups,
  // });

  // const mutation = useMutation({
  //   mutationFn: generateBackup,
  //   onMutate: () => {
  //     setLoadingMessage("Generando backup...");
  //   },
  //   onSuccess: () => {
  //     setLoadingMessage("");
  //     queryClient.invalidateQueries({ queryKey: ["backups"] });
  //   },
  //   onError: () => {
  //     setLoadingMessage("");
  //   },
  // });

  // const handleDownload = (filePath: string) => {
  //   // Esto depende de cómo configuraste el backend
  //   const url = `http://localhost:8000${filePath}`;
  //   window.open(url, "_blank");
  // };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <BackToDashboard />
          <h1>Configuraciones</h1>
          <p>
            En este lugar se pueden hacer configuraciones generales del sistema
          </p>
        </div>
      </div>
    </AuthGuard>
  );
}
