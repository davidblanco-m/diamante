@extends('layouts.app')

@section('content')

	@push('bottom_scripts')
	    <script src="{{ asset('js/ventas.js') }}"></script>
	@endpush

	<index></index>

@endsection
