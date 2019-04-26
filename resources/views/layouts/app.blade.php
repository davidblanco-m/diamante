<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900|Material+Icons" rel="stylesheet">

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/vue@2.6.10/dist/vue.min.js"></script>
    <script src="https://unpkg.com/axios/dist/axios.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vuetify/dist/vuetify.js"></script>
    <script src="https://code.jquery.com/jquery-3.4.0.min.js"></script>
    
    <!-- Styles -->
    <link href="https://cdn.jsdelivr.net/npm/vuetify/dist/vuetify.min.css" rel="stylesheet">
    <link href="{{ asset('css/app.css') }}" rel="stylesheet">

</head>
<body @stack('body')>
    <div id="app">
        <v-app> <!-- dark -->
            
            @auth
                @include('layouts.sidebar')
                @include('layouts.navbar')
            @endauth

            <v-content>
                <v-container fluid>
                    <v-layout align-center justify-center>
                        @yield('content')
                    </v-layout>
                </v-container>
            </v-content>

        </v-app>
    </div>
    
    <script src="{{ asset('js/app.js') }}"></script>
    @stack('bottom_scripts')
</body>
</html>
