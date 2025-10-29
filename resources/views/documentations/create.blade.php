@extends('layouts.app')

@section('content')
<div class="container">
    <h1>Crear nueva documentación</h1>

    <form action="{{ route('documentations.store') }}" method="POST" enctype="multipart/form-data">
        @csrf

        <div class="form-group">
            <label for="title">Título</label>
            <input type="text" class="form-control" name="title" required>
        </div>

        <div class="form-group">
            <label for="description">Descripción</label>
            <textarea class="form-control" name="description" rows="4" required></textarea>
        </div>

        <div class="form-group">
            <label for="cover_image">Portada</label>
            <input type="file" class="form-control" name="cover_image" accept="image/*">
        </div>

        <div class="form-group">
            <label for="file">Archivo</label>
            <input type="file" class="form-control" name="file" accept="application/pdf,video/*,image/*">
        </div>

        <div class="form-group">
            <label for="department">Departamento</label>
            <input type="text" class="form-control" name="department" required>
        </div>

        <button type="submit" class="btn btn-primary">Cargar documentación</button>
    </form>
</div>
@endsection
