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

    <!-- Icons -->
    <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.6.3/css/all.css"> 
    
    @auth
        @if (Auth::user()->role == 'ventas' || Auth::user()->role == 'ventas-admin')
            <style scoped>
                /*
                .marca_producto,
                .ventas_por_marca,
                .boton_devolver{
                    display: none !important;
                }
                */
            </style>
        @endif
    @endauth

</head>
<body @stack('body')>
    <div id="app" v-cloak>
        <v-app>
            
            <!-- NAVBAR AND SIDEBAR -->

            @include('layouts.sidebar')
            @include('layouts.navbar')

            <!-- CONTENT -->

            <v-main>
                <v-container fluid :class="{'px-6': $vuetify.breakpoint.smAndDown, 'px-12': $vuetify.breakpoint.mdAndUp}" class="py-6">
                    @yield('content')
                </v-container>
            </v-main>

            <!-- GLOBAL MESSAGE -->

            <v-snackbar
                v-model="message_visibility"
                :color="message_color"
                :timeout="6000"
            >
                @{{ message_text }}
                <v-btn dark text @click="message_visibility = false">Cerrar</v-btn>
            </v-snackbar>

            <!-- BLOCK UI -->
            
            <div class="spinner-container" :class="[block_ui_visiblity ? 'show-spinner' : '']">
                <span class="spinner"></span>
            </div>

        </v-app>
    </div>
    
    <script src="{{ asset('js/bootstrap.js') }}?version={{ env('APP_VERSION') }}"></script>
    @stack('bottom_scripts')
</body>
</html>
