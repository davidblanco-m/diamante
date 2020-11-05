@extends('layouts.app_login')

@section('content')

    @push('body')
        class='body_login'
    @endpush

    <v-content>
        <v-container fluid fill-height>
            <v-layout align-center justify-center>
                <v-flex xs12 sm7 md4>
                    <v-card class="elevation-12">
                        <v-card-text class="text-center" style="color: rgba(0,0,0,.87);">
                            <v-btn fab top dark absolute large color="white">
                                <img src="{{ env('STORE_LOGO') }}" height="40px" />
                            </v-btn>
                            
                            <div class="headline mb-3">{{ env('STORE_NAME') }}</div>
                            <div class="subtitle-1 font-weight-regular mb-12">Venta y Gestión de Productos</div>

                            <v-form id="login_form" method="POST" action="{{ route('login') }}">
                                @csrf
                                                           
                                @if ($errors->has('username'))
                                    <v-alert :value="true" color="error" icon="warning" outlined>
                                        {{ $errors->first('username') }}
                                    </v-alert>
                                    <br>
                                @endif

                                <v-text-field name="username" label="Usuario" type="text" :autofocus="true"></v-text-field>
                                <v-text-field name="password" label="Password" id="password" type="password"></v-text-field>
                                <br>
                                <v-btn type="submit" block color="grey darken-3" dark>INICIAR SESIÓN</v-btn>
                            </v-form>

                            <div class="mt-12">
                                Contáctanos: <a href="{{ env('STORE_CONTACT') }}" target="_blank">{{ env('STORE_NAME') }}</a>
                                <br>
                                Punto Diamante © 2020 Todos los derechos reservados.
                            </div>
                        </v-card-text>
                    </v-card>
                </v-flex>
            </v-layout>
        </v-container>
    </v-content>

    @push('bottom_scripts')
        <script src="{{ asset('js/login.js') }}?version={{ env('APP_VERSION') }}"></script>
    @endpush

@endsection
