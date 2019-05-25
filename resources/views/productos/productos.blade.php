@extends('layouts.app')

@section('content')

    @push('bottom_scripts')
        <script src="{{ asset('js/productos.js') }}"></script>
    @endpush

    <index></index>   

@endsection
