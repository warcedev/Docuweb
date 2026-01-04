<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class PasswordController extends Controller
{
    public function update(Request $request)
    {
        $user = $request->user();

        // ⚙️ Solo exigir la contraseña actual si el usuario ya tiene una
        $rules = [
            'password' => ['required', 'confirmed', 'min:8'],
        ];

        if (!empty($user->password)) {
            // Tiene contraseña → debe confirmar la actual
            $rules['current_password'] = ['required', 'current_password'];
        }

        $request->validate($rules);

        // 🔐 Actualizamos la nueva contraseña
        $user->update([
            'password' => Hash::make($request->password),
        ]);

        return back()->with('success', 'Contraseña actualizada correctamente.');
    }
}
