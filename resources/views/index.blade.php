@extends('layouts.app')

@section('content')
    
    <h1>Bienvenido</h1>

    @push('bottom_scripts')
        <script src="{{ asset('js/index.js') }}?version={{ env('APP_VERSION') }}"></script>
    @endpush
@endsection
