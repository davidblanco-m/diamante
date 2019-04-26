@extends('layouts.app')

@section('content')

    @push('body')
        class='body_login'
    @endpush

    <v-content>
        <v-container fluid fill-height>
            <v-layout align-center justify-center>
                <v-flex xs12 sm8 md4>
                    <v-card class="elevation-12">
                        <v-toolbar color="grey darken-3" dark flat>
                            <v-toolbar-title>Diamante</v-toolbar-title>
                        </v-toolbar>
                        <v-card-text>
                            <v-form id="login_form" method="POST" action="{{ route('login') }}">
                                @csrf
                                                           
                                @if ($errors->has('username'))
                                    <v-alert :value="true" color="error" icon="warning" outline>
                                        {{ $errors->first('username') }}
                                    </v-alert>
                                    <br>
                                @endif

                                <v-text-field prepend-icon="person" name="username" label="Usuario" type="text" autofocus="true"></v-text-field>
                                <v-text-field prepend-icon="lock" name="password" label="Password" id="password" type="password"></v-text-field>
                                <v-btn type="submit" block color="grey darken-3" dark>Login</v-btn>
                            </v-form>
                        </v-card-text>
                    </v-card>
                </v-flex>
            </v-layout>
        </v-container>
    </v-content>

    @push('bottom_scripts')
        <script src="{{ asset('js/login.js') }}"></script>
    @endpush

@endsection
