@extends('layouts.app')

@section('content')
<div class="container">

    <h1>Marcas</h1>

    <br>

<!--
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->

    <v-select
      :items="[
        { value: 1, text: 'Activas' },
        { value: 0, text: 'Inactivas' },
      ]"
      item-text="text"
      item-value="value"
      v-model="currentStatus"
      @change="getMarcaList()"
      label="Estado"
    ></v-select>
	
    <v-data-table
        :headers="[
            { text: 'Código', value: 'codigo' },
            { text: 'Marca', value: 'marca' },
            { text: 'Nombre del Responsable', value: 'nombre_responsable' },
            { text: 'Celular', value: 'celular' },
            { text: 'Email', value: 'email' },
            { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
        ]"
        :items="marcaList"
        :rows-per-page-items="[50, 80, 100]"
    >
        <template v-slot:items="props">
            <td>@{{ props.item.codigo }}</td>
            <td>@{{ props.item.marca }}</td>
            <td>@{{ props.item.nombre_responsable }}</td>
            <td>@{{ props.item.celular }}</td>
            <td>@{{ props.item.email }}</td>
            <td class="justify-center layout">
                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <v-btn icon @click="editMarca(props.item.id_marca)" class="mr-0 ml-0" v-on="on">
                            <v-icon small>edit</v-icon>
                        </v-btn>
                    </template>
                    <span>Editar marca</span>
                </v-tooltip>

                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <v-btn icon @click="deleteMarca(props.item.id_marca)" class="mr-0 ml-0" v-on="on">
                            <v-icon small>delete</v-icon>
                        </v-btn>
                    </template>
                    <span>Eliminar marca</span>
                </v-tooltip>
            </td>
        </template>
    </v-data-table>

<!--
/* ====================================================================== *
        NEW/EDIT MARCA
 * ====================================================================== */
-->

    <v-btn fab bottom right dark fixed @click.stop="newMarca()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="marcaDialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Marca</v-card-title>
            
            <v-form ref="marcaForm">
                <v-container>
                    <v-layout row wrap>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="marca.marca" 
                                :rules="[required, maxChars]" 
                                label="Marca" 
                                ref="marcaNombre"
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="marca.codigo" 
                                :rules="[required, maxChars]" 
                                label="Código" 
                            ></v-text-field>
                        </v-flex>

                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="marca.nombre_responsable" 
                                :rules="[required, maxChars]" 
                                label="Nombre del Responsable" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-switch v-model="marca.status" label="Estado"></v-switch>
                        </v-flex>

                        <v-flex xs12 sm6>
                            <v-dialog
                                v-model="datepickerDialog"
                                full-width
                                width="290px"
                            >
                                <template v-slot:activator="{ on }">
                                    <v-text-field
                                        v-model="marca.fecha_nacimiento"
                                        label="Fecha de Nacimiento"
                                        prepend-icon="event"
                                        readonly
                                        v-on="on"
                                    ></v-text-field>
                                </template>
                                <v-date-picker 
                                    ref="datepicker" 
                                    v-model="marca.fecha_nacimiento" 
                                    :max="new Date().toISOString().substr(0, 10)"
                                    min="1950-01-01"
                                    @change="datepickerDialog = false"
                                    scrollable
                                >
                                    <v-spacer></v-spacer>
                                    <v-btn flat color="primary" @click="datepickerDialog = false">Cancelar</v-btn>
                                    <v-btn flat color="primary" @click="datepickerDialog = false">OK</v-btn>
                                </v-date-picker>
                            </v-dialog>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="marca.lugar_nacimiento" 
                                :rules="[required, maxChars]" 
                                label="Lugar de Nacimiento" 
                            ></v-text-field>
                        </v-flex>
                        
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="marca.celular" 
                                :rules="[required, maxChars]" 
                                label="Celular" 
                                :mask="'phone'"
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="marca.email" 
                                :rules="[required, maxChars, email]" 
                                label="Email" 
                            ></v-text-field>
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="marcaDialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveMarca()">Guardar</v-btn>
            </v-card-actions>
      </v-card>
    </v-dialog>

    @push('bottom_scripts')
	    <script src="{{ asset('js/marcas.js') }}"></script>
	@endpush
</div>
@endsection
