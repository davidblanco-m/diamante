@extends('layouts.app')

@section('content')

    @push('bottom_scripts')
        <script src="{{ asset('js/productos.js') }}"></script>
    @endpush

    <h1>Productos</h1>

    <br>

<!--
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->
    
    <v-layout row wrap>
        <v-flex xs12 sm12>
            <v-combobox 
                v-model="currentMarca" 
                :items="marcaList" 
                item-text="marca" 
                label="Marca" 
                prepend-icon="loyalty"
                @change="getProductoList()"
            >
            </v-combobox>
        </v-flex>
    </v-layout>

    <v-alert :value="true" color="info" icon="info" outline v-if="currentMarca=='' || currentMarca==null">
        Selecciona una marca
    </v-alert>

<!--
/* ====================================================================== *
        PRODUCTOS / IMPORTAR
 * ====================================================================== */
-->    

    <producto-list v-show="currentMarca!='' && currentMarca!=null"></producto-list>

    <import-producto-list v-show="currentMarca!='' && currentMarca!=null" :marca="currentMarca"></import-producto-list>

<!--
/* ====================================================================== *
        SAVE PRODUCTO, PRODUCTO STOCK, PRODUCTO IMAGEN
 * ====================================================================== */
-->

    <save-producto v-show="currentMarca!='' && currentMarca!=null"></save-producto>

    <producto-stock></producto-stock> 

    <producto-imagen></producto-imagen>      

@endsection
