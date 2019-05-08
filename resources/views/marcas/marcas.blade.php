@extends('layouts.app')

@section('content')
    
    @push('bottom_scripts')
        <script src="{{ asset('js/marcas.js') }}"></script>
    @endpush

    <h1>Marcas</h1>

    <br>

<!--
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->
	
    <marca-list></marca-list>

<!--
/* ====================================================================== *
        NEW/EDIT MARCA
 * ====================================================================== */
-->

    <save-marca></save-marca>

@endsection
