@extends('layouts.app')

@section('content')
    
    @push('bottom_scripts')
        <script src="{{ asset('js/ventas_del_dia.js') }}"></script>
    @endpush

    <index></index>

@endsection
