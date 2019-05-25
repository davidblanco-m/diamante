@extends('layouts.app')

@section('content')
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card">
                    <h1>Bienvenido</h1>
                </div>
            </div>
        </div>
    </div>

    @push('bottom_scripts')
        <script src="{{ asset('js/index.js') }}"></script>
    @endpush
@endsection
