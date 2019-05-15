@extends('layouts.app')

@section('content')

	@push('bottom_scripts')
	    <script src="{{ asset('js/reporte_ventas.js') }}"></script>
	@endpush

	<index></index>

@endsection
