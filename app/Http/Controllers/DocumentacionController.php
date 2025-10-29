<?php

namespace App\Http\Controllers;

use App\Models\Documentacion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DocumentacionController extends Controller
{
    // 📄 LISTAR documentos (con autor)
    public function index()
    {
        $documentos = Documentacion::with(['user' => function ($q) {
            // ✅ Seleccionamos solo los campos necesarios
            $q->select('id', 'name', 'profile_photo_path', 'email');
        }])->latest()->get();

        // ✅ Transformamos la relación user para incluir la URL completa de la foto
        $documentos->transform(function ($doc) {
            $doc->user->profile_photo_url = $doc->user->profile_photo_path
                ? asset('storage/' . $doc->user->profile_photo_path)
                : 'https://ui-avatars.com/api/?name=' . urlencode($doc->user->name);
            return $doc;
        });

        return Inertia::render('Principal', [
            'documentos' => $documentos,
        ]);
    }

    // 🆕 FORMULARIO DE CREACIÓN
    public function create()
    {
        return Inertia::render('Documentacion/Create');
    }

    // 💾 GUARDAR NUEVO DOCUMENTO
    public function store(Request $request)
    {
        $data = $request->validate([
            'titulo' => 'required|string|max:255',
            'contenido' => 'nullable|string',
            'archivo' => [
                'nullable',
                'file',
                function ($attribute, $value, $fail) {
                    if ($value && $value->getMimeType()) {
                        $isVideo = str_starts_with($value->getMimeType(), 'video/');
                        $maxKB = $isVideo ? 512000 : 6144; // 500 MB o 6 MB
                        $sizeKB = $value->getSize() / 1024;

                        if ($sizeKB > $maxKB) {
                            $fail("El archivo excede el tamaño máximo permitido (" . ($isVideo ? "500 MB" : "6 MB") . ").");
                        }
                    }
                },
            ],
            'portada' => 'nullable|file|mimes:jpg,jpeg,png|max:6144',
        ]);

        $data['user_id'] = auth()->id();

        if ($request->hasFile('archivo')) {
            $data['archivo'] = $request->file('archivo')->store('documentos', 'public');
        }

        if ($request->hasFile('portada')) {
            $data['portada'] = $request->file('portada')->store('portadas', 'public');
        }

        Documentacion::create($data);

        return redirect()->route('principal')->with('success', 'Documentación creada correctamente.');
    }

    // 🔍 VER DOCUMENTO INDIVIDUAL
    public function show($id)
    {
        $documento = Documentacion::with('user')->findOrFail($id);

        // ✅ Aseguramos que el autor tenga su foto con URL completa
        if ($documento->user) {
            $documento->user->profile_photo_url = $documento->user->profile_photo_path
                ? asset('storage/' . $documento->user->profile_photo_path)
                : 'https://ui-avatars.com/api/?name=' . urlencode($documento->user->name);
        }

        return Inertia::render('Documentacion/Show', [
            'documento' => $documento,
        ]);
    }

    // ✏️ EDITAR DOCUMENTO (solo Gerente o Administrador)
    public function edit($id)
    {
        $documento = Documentacion::findOrFail($id);

        if (!in_array(auth()->user()->rol, ['Gerente', 'Administrador'])) {
            abort(403, 'No tiene permisos para editar este documento.');
        }

        return Inertia::render('Documentacion/Edit', [
            'documento' => $documento,
        ]);
    }

    // 🔄 ACTUALIZAR DOCUMENTO
    public function update(Request $request, $id)
    {
        $documento = Documentacion::findOrFail($id);

        if (!in_array(auth()->user()->rol, ['Gerente', 'Administrador'])) {
            abort(403, 'No tiene permisos para actualizar este documento.');
        }

        $data = $request->validate([
            'titulo' => 'required|string|max:255',
            'contenido' => 'nullable|string',
            'portada' => 'nullable|file|mimes:jpg,jpeg,png|max:6144',
            'archivo' => 'nullable|file',
        ]);

        if ($request->hasFile('archivo')) {
            $data['archivo'] = $request->file('archivo')->store('documentos', 'public');
        }

        if ($request->hasFile('portada')) {
            $data['portada'] = $request->file('portada')->store('portadas', 'public');
        }

        $documento->update($data);

        return redirect()->route('principal')->with('success', 'Documento actualizado correctamente.');
    }

    // 🗑 ELIMINAR DOCUMENTO
    public function destroy($id)
    {
        $documento = Documentacion::findOrFail($id);

        if (!in_array(auth()->user()->rol, ['Gerente', 'Administrador'])) {
            abort(403, 'No tiene permisos para eliminar este documento.');
        }

        $documento->delete();

        return redirect()->route('principal')->with('success', 'Documento eliminado correctamente.');
    }
}
