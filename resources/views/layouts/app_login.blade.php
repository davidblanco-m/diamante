<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="{{ env('STORE_FAVICON') }}" type="image/png">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ env('STORE_NAME') }}</title>

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900|Material+Icons" rel="stylesheet">

    <!-- Styles -->
    <link href="{{ asset('css/app.css') }}" rel="stylesheet">

</head>
<body @stack('body')>
    <div id="app" v-cloak>
        <v-app>

            <v-content>
                <v-container fluid class="fill-height">
                    @yield('content')
                </v-container>
            </v-content>

        </v-app>
    </div>
    
    <script src="{{ asset('js/bootstrap.js') }}?version={{ env('APP_VERSION') }}"></script>
    @stack('bottom_scripts')
</body>
</html>
