@extends('layouts.app')

@section('content')

	@push('bottom_scripts')
	    <script src="{{ asset('js/log_productos.js') }}"></script>
	@endpush

	<index></index>

@endsection
