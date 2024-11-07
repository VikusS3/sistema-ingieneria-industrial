"use client";

import { useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import Button from "@mui/material/Button";
import { DownloadIcon } from "lucide-react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { PdfJs } from "@react-pdf-viewer/core";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleDownload = () => {
    downloadPDF("reporte/docentes-pdf", "reporte-docentes.pdf");
  };

  const handlePreview = async () => {
    const url = await fetchPDFPreview("reporte/docentes-pdf");
    if (url) {
      setPdfUrl(url);
    }
  };

  return (
    <div>
      <Button
        variant="contained"
        color="primary"
        startIcon={<DownloadIcon />}
        onClick={handlePreview}
      >
        Ver Reporte de Docentes
      </Button>

      <Button
        variant="contained"
        color="secondary"
        startIcon={<DownloadIcon />}
        onClick={handleDownload}
      >
        Descargar Reporte de Docentes
      </Button>

      {pdfUrl && (
        <div>
          <h3>Vista Previa del Reporte de Docentes</h3>
          <Worker
            workerUrl={`https://unpkg.com/pdfjs-dist@2.7.570/build/pdf.worker.min.js`}
          >
            <Viewer fileUrl={pdfUrl} />
          </Worker>
        </div>
      )}
    </div>
  );
}
