<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="img/favicon.ico" type="image/png">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>Punto Diamante</title>

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900|Material+Icons" rel="stylesheet">

    <!-- Scripts -->
    <!--
    <script src="https://cdn.jsdelivr.net/npm/vue@2.6.10/dist/vue.js"></script>
    <script src="https://unpkg.com/axios/dist/axios.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vuetify/dist/vuetify.min.js"></script>
    <script src="https://code.jquery.com/jquery-3.4.0.min.js"></script>
    -->
    
    <!-- Styles -->
    <link href="https://cdn.jsdelivr.net/npm/vuetify/dist/vuetify.min.css" rel="stylesheet">
    <link href="{{ asset('css/app.css') }}" rel="stylesheet">
    
    @auth
        @if (Auth::user()->role != 'admin')
            <style scoped>
                .marca_producto{
                    display: none !important;
                }
            </style>
        @endif
    @endauth

</head>
<body @stack('body')>
    <div id="app" v-cloak>
        <v-app> <!-- dark -->
            
            <!-- NAVBAR AND SIDEBAR -->

            @auth
                @include('layouts.sidebar')
                @include('layouts.navbar')
            @endauth

            <!-- CONTENT -->

            <v-content>
                <v-container fluid>
                    <v-layout align-center justify-center>
                        <div class="container">
                            @yield('content')
                        </div>
                    </v-layout>
                </v-container>
            </v-content>

            <!-- GLOBAL MESSAGE -->

            <v-snackbar
                v-model="message_visibility"
                :color="message_color"
                :timeout="6000"
            >
                @{{ message_text }}
                <v-btn dark flat @click="message_visibility = false">Cerrar</v-btn>
            </v-snackbar>

            <!-- BLOCK UI -->
            
            <div class="spinner-container" :class="[block_ui_visiblity ? 'show-spinner' : '']">
                <span class="spinner"></span>
            </div>

        </v-app>
    </div>
    
    <script src="{{ asset('js/bootstrap.js') }}"></script>
    @stack('bottom_scripts')
</body>
</html>
