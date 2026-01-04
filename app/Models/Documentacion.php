<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Documentacion extends Model
{
    use HasFactory; // 🔹 siempre al inicio

    protected $fillable = [
        'titulo',
        'contenido',
        'archivo',
        'portada',
        'user_id', // quién creó el documento
    ];

    // 🔹 Relación con el usuario (autor del documento)
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
