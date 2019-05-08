@extends('layouts.app')

@section('content')

    @push('bottom_scripts')
        <script src="{{ asset('js/tiposproductos.js') }}"></script>
    @endpush

    <h1>Tipos de Producto</h1>

    <br>

<!--
/* ====================================================================== *
        TIPO PRODUCTO LIST
 * ====================================================================== */
-->

    <tipoproducto-list></tipoproducto-list>

<!--
/* ====================================================================== *
        NEW/EDIT TIPO DE PRODUCTO
 * ====================================================================== */
-->

    <save-tipoproducto></save-tipoproducto>

@endsection
