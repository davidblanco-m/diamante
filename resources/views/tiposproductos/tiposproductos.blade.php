@extends('layouts.app')

@section('content')
<div class="container">

    <h1>Tipos de Producto</h1>

    <br>

<!--
/* ====================================================================== *
        TIPO PRODUCTO LIST
 * ====================================================================== */
-->

    <v-select
      :items="[
        { value: 1, text: 'Activos' },
        { value: 0, text: 'Inactivaos' },
      ]"
      item-text="text"
      item-value="value"
      v-model="currentStatus"
      @change="getTipoproductoList()"
      label="Estado"
    ></v-select>
	
    <v-data-table
        :headers="[
            { text: 'Id', value: 'id', sortable: false },
            { text: 'Nombre', value: 'nombre' },
            { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
        ]"
        :items="tipoproductoList"
        :rows-per-page-items="[50, 80, 100]"
    >
        <template v-slot:items="props">
            <td>@{{ props.item.id_tipoproducto }}</td>
            <td>@{{ props.item.nombre }}</td>
            <td class="justify-center layout">
                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <v-btn icon @click="editTipoproducto(props.item.id_tipoproducto)" class="mr-0 ml-0" v-on="on">
                            <v-icon small>edit</v-icon>
                        </v-btn>
                    </template>
                    <span>Editar tipo de producto</span>
                </v-tooltip>

                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <v-btn icon @click="deleteTipoproducto(props.item.id_tipoproducto)" class="mr-0 ml-0" v-on="on">
                            <v-icon small>delete</v-icon>
                        </v-btn>
                    </template>
                    <span>Eliminar tipo de producto</span>
                </v-tooltip>
            </td>
        </template>
    </v-data-table>

<!--
/* ====================================================================== *
        NEW/EDIT TIPO DE PRODUCTO
 * ====================================================================== */
-->

    <v-btn fab bottom right dark fixed @click.stop="newTipoproducto()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="tipoproductoDialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Tipo de Producto</v-card-title>
            
            <v-form ref="tipoproductoForm">
                <v-container>
                    <v-layout row wrap>
                        <v-flex xs12 sm8>
                            <v-text-field 
                                v-model="tipoproducto.nombre" 
                                :rules="[required, maxChars]" 
                                label="Nombre" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm4>
                            <v-switch v-model="tipoproducto.status" label="Estado"></v-switch>
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="tipoproductoDialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveTipoproducto()">Guardar</v-btn>
            </v-card-actions>
      </v-card>
    </v-dialog>

    @push('bottom_scripts')
	    <script src="{{ asset('js/tiposproductos.js') }}"></script>
	@endpush
</div>
@endsection
