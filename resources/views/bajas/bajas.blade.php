@extends('layouts.app')

@section('content')

	@push('bottom_scripts')
	    <script src="{{ asset('js/bajas.js') }}"></script>
	@endpush

	<index></index>

@endsection
