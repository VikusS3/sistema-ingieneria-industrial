"use client";

import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { version as pdfjsVersion } from "pdfjs-dist";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
interface PDFViewerComponentProps {
  pdfUrl: string;
}

const PDFViewerComponent = ({ pdfUrl }: PDFViewerComponentProps) => {
  const defaultLayout = defaultLayoutPlugin();
  return (
    <div className="h-[750px]">
      <Worker
        workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.js`}
      >
        <Viewer fileUrl={pdfUrl} plugins={[defaultLayout]} />
      </Worker>
    </div>
  );
};

export default PDFViewerComponent;
