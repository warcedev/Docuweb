@extends('layouts.app')

@section('content')
<div class="container">
    <h1>Documentaciones</h1>

    @foreach($documentations as $documentation)
        <div class="card mb-3">
            <img src="{{ Storage::url($documentation->cover_image) }}" class="card-img-top" alt="Portada">
            <div class="card-body">
                <h5 class="card-title">{{ $documentation->title }}</h5>
                <p class="card-text">{{ $documentation->description }}</p>
                <a href="{{ Storage::url($documentation->file_path) }}" class="btn btn-primary" target="_blank">Ver archivo</a>
            </div>
        </div>
    @endforeach
</div>
@endsection
