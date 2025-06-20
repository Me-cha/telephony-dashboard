import { IconButton, Stack } from "@mui/material";
import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import ZoomOutMapIcon from "@mui/icons-material/ZoomOutMap";

const PDFViewer = ({ file }) => {
  const [numPages, setNumPages] = useState(null);
  const [error, setError] = useState("");

  pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

  useEffect(() => {
    if (!file) {
      setError("No file provided.");
      setNumPages(null);
    } else if (file.type !== "application/pdf") {
      setError("Please provide a valid PDF file.");
      setNumPages(null);
    } else {
      setError("");
    }
  }, [file]);

  // Callback to capture the number of pages in the document
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setError("");
  };

  // Handle errors in rendering or loading the document
  const onDocumentLoadError = (error) => {
    setError("Failed to load the document. Ensure the file is valid.");
    console.error(error.message);
  };

  const openInNewWindow = () => {
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, "_blank");
      URL.revokeObjectURL(fileURL);
    } else {
      alert("Failed to load file.");
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <Stack
        justifyContent={"space-between"}
        alignItems={"center"}
        flexDirection={"row"}
      >
        <div>
          {" "}
          <h2>PDF Viewer</h2>
        </div>
        <div>
          <IconButton onClick={openInNewWindow}>
            <ZoomOutMapIcon />
          </IconButton>
        </div>
      </Stack>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {file && !error && (
        <Document
          file={file}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          //   options={{ worker: pdfjs.GlobalWorkerOptions.workerSrc }}
        >
          {[...Array(numPages)].map((_, index) => (
            <Page
              key={index}
              pageNumber={index + 1}
              scale={0.7}
              renderTextLayer
              renderAnnotationLayer
            />
          ))}
        </Document>
      )}
    </div>
  );
};

export default PDFViewer;
