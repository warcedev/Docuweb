<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PasswordController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\DocumentacionController;
use App\Http\Controllers\Auth\VerificationController;
use App\Http\Controllers\UserAdminController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
| Rutas principales de la aplicación
*/

// 🔹 Página de inicio: Login (solo para invitados)
Route::get('/', [AuthenticatedSessionController::class, 'create'])
    ->middleware('guest')
    ->name('login');

// 🔹 Rutas protegidas por autenticación + verificación
Route::middleware(['auth', 'verified'])->group(function () {

    // 📚 Documentación
    Route::prefix('documentacion')->group(function () {
        Route::get('/create', [DocumentacionController::class, 'create'])->name('documentacion.create');
        Route::post('/', [DocumentacionController::class, 'store'])->name('documentacion.store');
        Route::get('/{id}', [DocumentacionController::class, 'show'])->name('documentacion.show');
        Route::get('/{id}/edit', [DocumentacionController::class, 'edit'])->name('documentacion.edit');
        Route::put('/{id}', [DocumentacionController::class, 'update'])->name('documentacion.update');
        Route::delete('/{id}', [DocumentacionController::class, 'destroy'])->name('documentacion.destroy');
    });

    // Página principal
    Route::get('/principal', [DocumentacionController::class, 'index'])->name('principal');

    // Dashboard (opcional)
    Route::get('/dashboard', fn () => Inertia::render('Dashboard'))->name('dashboard');

    // 👤 Perfil de usuario
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update'); // <- PATCH se usa con useForm.patch()
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // 🔐 Cambio de contraseña (desde el perfil)
    Route::put('/user/password', [PasswordController::class, 'update'])->name('password.update');
});

// 🔹 Rutas solo para administradores
Route::middleware(['auth', 'verified', 'admin'])->group(function () {
    Route::get('/admin/usuarios', [UserAdminController::class, 'index'])->name('admin.usuarios');
    Route::patch('/admin/usuarios/{id}/rol', [UserAdminController::class, 'updateRole'])->name('admin.usuarios.rol');
    Route::patch('/admin/usuarios/{id}/toggle', [UserAdminController::class, 'toggleStatus'])->name('admin.usuarios.toggle');
});

// 🔹 Rutas de verificación (NO requieren login)
Route::get('/verificar-codigo', [VerificationController::class, 'showForm'])->name('verificar.codigo');
Route::post('/verificar-codigo', [VerificationController::class, 'verify'])->name('verificar.codigo.post');

// 🔹 Rutas de autenticación (Laravel Breeze / Jetstream)
require __DIR__ . '/auth.php';
