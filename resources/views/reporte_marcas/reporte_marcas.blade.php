@extends('layouts.app')

@section('content')

	@push('bottom_scripts')
	    <script src="{{ asset('js/reporte_marcas.js') }}?version={{ env('APP_VERSION') }}"></script>
	@endpush

	<index></index>

@endsection
