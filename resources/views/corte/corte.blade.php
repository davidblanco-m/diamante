@extends('layouts.app')

@section('content')
    
    @push('bottom_scripts')
        <script src="{{ asset('js/corte.js') }}"></script>
    @endpush

    <index></index>

@endsection
