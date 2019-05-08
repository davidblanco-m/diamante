@extends('layouts.app')

@section('content')
    
    @push('bottom_scripts')
        <script src="{{ asset('js/corte.js') }}"></script>
    @endpush

    <h1>Corte</h1>

    <br>

<!--
/* ====================================================================== *
        GET CORTE ACTUAL
 * ====================================================================== */
-->    

    <get-corte></get-corte>

<!--
/* ====================================================================== *
        ABRIR CORTE
 * ====================================================================== */
-->

    <abrir-corte></abrir-corte>

@endsection
