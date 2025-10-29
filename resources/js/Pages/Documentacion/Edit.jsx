import React, { useRef, useMemo } from "react";
import AppLayout from "@/Layouts/AppLayout";
import { useForm, Link } from "@inertiajs/react";
import ReactQuill from "react-quill";
import hljs from "highlight.js";
import "react-quill/dist/quill.snow.css";
import "../../../css/quill.css"; // ✅ importa el nuevo CSS personalizado
import "highlight.js/styles/github.css";

export default function Edit({ documento }) {
  if (!documento) {
    return (
      <AppLayout>
        <div className="p-10 text-center text-gray-500">
          Cargando documento...
        </div>
      </AppLayout>
    );
  }

  const quillRef = useRef(null);

  const { data, setData, put, processing, errors } = useForm({
    titulo: documento.titulo || "",
    contenido: documento.contenido || "",
    portada: null,
    archivo: null,
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const editor = quillRef.current?.getEditor();
    const html = editor ? editor.root.innerHTML : "";

    const decodedHtml = html
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");

    const formData = new FormData();
    formData.append("titulo", data.titulo);
    formData.append("contenido", decodedHtml);
    if (data.portada) formData.append("portada", data.portada);
    if (data.archivo) formData.append("archivo", data.archivo);

    put(route("documentacion.update", documento.id), {
      data: formData,
      forceFormData: true,
    });
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6 mt-10 border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          ✏️ Editar Documento
        </h1>

        <Link
          href={route("principal")}
          className="inline-block mb-6 text-sm text-orange-600 hover:underline"
        >
          ← Volver al listado
        </Link>

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="space-y-5"
        >
          {/* 🏷️ Título */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Título
            </label>
            <input
              type="text"
              value={data.titulo}
              onChange={(e) => setData("titulo", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500"
            />
            {errors.titulo && (
              <p className="text-sm text-red-600 mt-1">{errors.titulo}</p>
            )}
          </div>

          {/* 📝 Editor Quill */}
          <div className="quill-wrapper">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contenido
            </label>
            <ReactQuill
              ref={quillRef}
              defaultValue={data.contenido}
              onChange={(value) => setData("contenido", value)}
              modules={quillModules}
              formats={quillFormats}
              theme="snow"
            />
            {errors.contenido && (
              <p className="text-sm text-red-600 mt-1">{errors.contenido}</p>
            )}
          </div>

          {/* 🖼️ Portada */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Portada (opcional)
            </label>
            <input
              type="file"
              onChange={(e) => setData("portada", e.target.files[0])}
              className="block w-full text-sm text-gray-700"
            />
            {documento.portada && (
              <img
                src={`/storage/${documento.portada}`}
                alt="Portada actual"
                className="mt-3 w-40 rounded-lg border"
              />
            )}
          </div>

          {/* 📎 Archivo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Archivo (opcional)
            </label>
            <input
              type="file"
              onChange={(e) => setData("archivo", e.target.files[0])}
              className="block w-full text-sm text-gray-700"
            />
            {documento.archivo && (
              <p className="text-sm text-gray-600 mt-2">
                Archivo actual:{" "}
                <a
                  href={`/storage/${documento.archivo}`}
                  target="_blank"
                  className="text-orange-600 hover:underline"
                >
                  Ver archivo
                </a>
              </p>
            )}
          </div>

          {/* 🔘 Botones */}
          <div className="flex justify-end items-center gap-3">
            <Link
              href={route("principal")}
              className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100 transition"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={processing}
              className="px-5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium transition"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
