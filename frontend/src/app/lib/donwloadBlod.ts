export function downloadBlob(data: Blob, filename: string) {
  const urlBlob = window.URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = urlBlob;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(urlBlob);
}
