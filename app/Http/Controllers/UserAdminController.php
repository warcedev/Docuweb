<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserAdminController extends Controller
{
    public function index()
    {
        $usuarios = User::select('id', 'name', 'apellido', 'email', 'departamento', 'cargo', 'rol', 'activo')->get();

        return Inertia::render('Admin/Usuarios', [
            'usuarios' => $usuarios,
        ]);
    }

    public function updateRole(Request $request, $id)
    {
        $request->validate([
            'rol' => 'required|in:Administrador,Gerente,Usuario',
        ]);

        $user = User::findOrFail($id);
        $user->rol = $request->rol;
        $user->save();

        return back()->with('status', 'Rol actualizado correctamente.');
    }

    public function toggleStatus($id)
    {
        $user = User::findOrFail($id);
        $user->activo = !$user->activo; // Cambia de true a false o viceversa
        $user->save();

        return back()->with('status', 'Estado de usuario actualizado.');
    }
}
