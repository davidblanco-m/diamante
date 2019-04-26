@extends('layouts.app')

@section('content')
<div class="container">

    <h1>Productos</h1>

    <br>

<!--
/* ====================================================================== *
        PRODUCTO LIST
 * ====================================================================== */
-->

    <v-combobox 
        v-model="currentIdMarca" 
        :items="marcaList" 
        item-text="marca" 
        item-value="id_marca" 
        label="Selecciona una marca" 
        prepend-icon="loyalty"
        @change="getProductoList()"
    >
    </v-combobox>
	
    <v-card v-show="currentIdMarca!='' && currentIdMarca!=null">
        <v-card-title>
            <v-text-field
                v-model="searchProduct"
                append-icon="search"
                label="Buscar"
                single-line
                hide-details
                box
            ></v-text-field>
        </v-card-title>
        <v-data-table
            :headers="[
                { text: 'Nombre', value: 'nombre' },
                { text: 'Descripción', value: 'descripcion' },
                { text: 'Precio', value: 'precio' },
                { text: 'Status', value: 'status' },
            ]"
            :items="productoList"
            :search="searchProduct"
        >
            <template v-slot:items="props">
                <td>@{{ props.item.nombre }}</td>
                <td>@{{ props.item.descripcion }}</td>
                <td>@{{ props.item.precio }}</td>
                <td>@{{ props.item.status }}</td>
                <td class="justify-center layout">
                    <v-btn icon @click="editMarca(props.item.id_marca)" class="mr-0 ml-0">
                        <v-icon small>edit</v-icon>
                    </v-btn>
                    <v-btn icon @click="deleteMarca(props.item.id_marca)" class="mr-0 ml-0">
                        <v-icon small>delete</v-icon>
                    </v-btn>
                </td>
            </template>
        </v-data-table>
    </v-card>

<!--
/* ====================================================================== *
        NEW/EDIT PRODUCTO
 * ====================================================================== */
-->

    <v-btn fab bottom right dark fixed @click.stop="newProducto()" v-show="currentIdMarca!='' && currentIdMarca!=null">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="productoDialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Producto</v-card-title>
            
            <v-form ref="productoForm">
                <v-container>
                    <v-layout row wrap>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.nombre" 
                                :rules="[required, maxChars]" 
                                label="Nombre" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.descripcion" 
                                :rules="[required, maxChars]" 
                                label="Descripción" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12>
                            <v-text-field 
                                v-model="producto.precio" 
                                :rules="[required, maxChars]" 
                                label="Precio" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12>
                            <v-btn color="success" @click="$refs.inputUpload.click()">Success</v-btn>
                            <input v-show="false" ref="inputUpload" type="file" @change="" >
                            <!-- https://stackoverflow.com/questions/44989162/file-upload-in-vuetify -->
                            <!-- UPLOAD FILE VIA AXIOS https://stackoverflow.com/questions/44850820/uploading-files-with-vuejs-axios-and-laravel -->
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="productoDialog = false; marca = {}">Cancel</v-btn>
                <v-btn flat @click="saveMarca()">Save</v-btn>
            </v-card-actions>
      </v-card>
    </v-dialog>

<!--
/* ====================================================================== *
        MESSAGE
 * ====================================================================== */
-->

    <v-snackbar
        v-model="showMessage"
        :color="messageColor"
        :timeout="'6000'"
    >
        @{{ message }}
        <v-btn dark flat @click="showMessage = false">Cerrar</v-btn>
    </v-snackbar>

    @push('bottom_scripts')
	    <script src="{{ asset('js/productos.js') }}"></script>
	@endpush
</div>
@endsection
