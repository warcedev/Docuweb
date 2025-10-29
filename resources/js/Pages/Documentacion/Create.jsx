import React, { useState, useRef, useMemo } from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Inertia } from "@inertiajs/inertia";
import ReactQuill from "react-quill";
import hljs from "highlight.js";
import "react-quill/dist/quill.snow.css";
import "../../../css/quill.css"; // ✅ tu CSS personalizado
import "highlight.js/styles/github.css";

export default function CreateDocument() {
  const [titulo, setTitulo] = useState("");
  const [archivo, setArchivo] = useState(null);
  const [portada, setPortada] = useState(null);
  const [previewPortada, setPreviewPortada] = useState(null);
  const [errorArchivo, setErrorArchivo] = useState("");
  const quillRef = useRef(null);

  const quillModules = useMemo(
    () => ({
      syntax: { highlight: (text) => hljs.highlightAuto(text).value },
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image", "video"],
        ["clean"],
        ["code-block"],
      ],
      clipboard: { matchVisual: false },
    }),
    []
  );

  const quillFormats = useMemo(
    () => [
      "header",
      "bold",
      "italic",
      "underline",
      "strike",
      "list",
      "bullet",
      "link",
      "image",
      "video",
      "code-block",
    ],
    []
  );

  const submit = (e) => {
    e.preventDefault();
    if (errorArchivo) {
      alert("Corrige los errores antes de guardar.");
      return;
    }

    const editor = quillRef.current?.getEditor();
    const html = editor ? editor.root.innerHTML : "";

    const decodedHtml = html
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");

    const formData = new FormData();
    formData.append("titulo", titulo);
    formData.append("contenido", decodedHtml);
    if (archivo) formData.append("archivo", archivo);
    if (portada) formData.append("portada", portada);

    Inertia.post(route("documentacion.store"), formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  };

  const handleArchivoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const isVideo = file.type.startsWith("video/");
    const maxSize = isVideo ? 500 * 1024 * 1024 : 6 * 1024 * 1024;

    if (file.size > maxSize) {
      setErrorArchivo(
        isVideo
          ? "El video supera el límite de 500 MB."
          : "El archivo supera el límite de 6 MB."
      );
      setArchivo(null);
    } else {
      setArchivo(file);
      setErrorArchivo("");
    }
  };

  const handlePortadaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 6 * 1024 * 1024) {
        alert("La portada no puede superar los 6 MB.");
        e.target.value = null;
        return;
      }

      setPortada(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewPortada(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewPortada(null);
    }
  };

  return (
    <AppLayout>
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Crear Documentación
        </h1>

        <form onSubmit={submit} className="space-y-6 max-w-2xl mx-auto">
          {/* 🏷️ Título */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Título *
            </label>
            <input
              type="text"
              placeholder="Ingrese el título"
              className="border p-2 w-full rounded"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          {/* 📝 Editor Quill */}
          <div className="quill-wrapper">
            <label className="block text-gray-700 font-semibold mb-2">
              Contenido
            </label>
            <ReactQuill
              ref={quillRef}
              defaultValue=""
              modules={quillModules}
              formats={quillFormats}
              theme="snow"
            />
          </div>

          {/* 🖼️ Portada */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Portada (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handlePortadaChange}
              className="border p-2 w-full rounded"
            />
            {previewPortada && (
              <div className="mt-4">
                <p className="text-gray-700 mb-2">Vista previa:</p>
                <img
                  src={previewPortada}
                  alt="Vista previa de la portada"
                  className="max-h-64 rounded shadow-lg"
                />
              </div>
            )}
          </div>

          {/* 📎 Archivo adjunto */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Archivo adjunto (opcional)
            </label>
            <input
              type="file"
              className="border p-2 w-full rounded"
              onChange={handleArchivoChange}
              accept=".jpg,.jpeg,.png,.gif,.mp4,.pdf"
            />
            {errorArchivo && (
              <p className="text-red-600 text-sm mt-2">{errorArchivo}</p>
            )}
          </div>

          {/* 🔘 Botón */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
