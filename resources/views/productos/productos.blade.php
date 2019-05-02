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
    
    <v-layout row wrap>
        <v-flex xs12 sm8>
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
        <v-flex xs12 sm2></v-flex>
        <v-flex xs12 sm2>
            <v-select 
                v-model="currentStatus"
                :items="[{value: 1, text: 'Activo'}, {value: 0, text: 'Inactivo'}]"
                item-text="text" 
                item-value="value" 
                label="Status"
                @change="getProductoList()"
            >
            </v-select>
        </v-flex>
    </v-layout>

    <v-alert :value="true" color="info" icon="info" outline v-if="currentMarca=='' || currentMarca==null">
        Selecciona una marca
    </v-alert>
	
    <v-card v-show="currentMarca!='' && currentMarca!=null">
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
                { text: 'Imagen', value: 'imagen', sortable: false },
                { text: 'Nombre', value: 'nombre' },
                { text: 'Descripción', value: 'descripcion' },
                { text: 'Precio', value: 'precio' },
                { text: 'Tipo de Producto', value: 'tipoproducto' },
                { text: 'Existencia', value: 'existencia', align: 'center' },
                { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
            ]"
            :items="productoList"
            :search="searchProduct"
            :rows-per-page-items="[50, 80, 100]"
        >
            <template v-slot:items="props">
                <td>
                    <img 
                        :src="'img/productos/'+(props.item.imagen_url)" 
                        height="50px" 
                        v-if="props.item.imagen_url!='' && props.item.imagen_url!=null" 
                        style="display: block;"
                    />
                </td>
                <td>@{{ props.item.nombre }}</td>
                <td>@{{ props.item.descripcion }}</td>
                <td>@{{ props.item.precio }}</td>
                <td>@{{ props.item.tipoproducto.nombre }}</td>
                <td class="text-xs-center">@{{ props.item.producto_stock_list.length }}</td>
                <td class="justify-center layout">
                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="uploadProductoImagen(props.item.id_producto)" class="mr-0 ml-0" v-on="on"> 
                                <v-icon small>add_photo_alternate</v-icon>
                            </v-btn>
                        </template>
                        <span>Subir imagen</span>
                    </v-tooltip>

                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="productoStock(props.item.id_producto)" class="mr-0 ml-0" v-on="on">
                                <v-icon small>list_alt</v-icon>
                            </v-btn>
                        </template>
                        <span>Ajustar existencia</span>
                    </v-tooltip>

                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="editProducto(props.item.id_producto)" class="mr-0 ml-0" v-on="on">
                                <v-icon small>edit</v-icon>
                            </v-btn>
                        </template>
                        <span>Editar producto</span>
                    </v-tooltip>
                        
                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="deleteProducto(props.item.id_producto)" class="mr-0 ml-0" v-on="on">
                                <v-icon small>delete</v-icon>
                            </v-btn>
                            </template>
                        <span>Eliminar producto</span>
                    </v-tooltip>
                </td>
            </template>
        </v-data-table>
    </v-card>

    <div class="text-xs-right" v-show="currentMarca!='' && currentMarca!=null">
        <br>
        <v-btn @click="importProductoList()" color="info ma-0" small text-right>
            <v-icon left dark>cloud_upload</v-icon> 
            Importar Productos Nuevos
        </v-btn>
    </div>

<!--
/* ====================================================================== *
        NEW/EDIT PRODUCTO
 * ====================================================================== */
-->

    <v-btn fab bottom right dark fixed @click.stop="newProducto()" v-show="currentMarca!='' && currentMarca!=null">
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
                                ref="productoNombre"
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.descripcion" 
                                :rules="[required, maxChars]" 
                                label="Descripción" 
                            ></v-text-field>
                        </v-flex>

                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.precio" 
                                :rules="[required, maxChars]" 
                                label="Precio" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-select 
                                v-model="producto.id_tipoproducto"
                                :items="tipoproductoList" 
                                item-text="nombre" 
                                item-value="id_tipoproducto" 
                                label="Tipo de Producto"
                                :rules="[required]" 
                            >
                            </v-select>
                        </v-flex>

                        <v-flex xs12 sm12>
                            <v-switch v-model="producto.status" label="Status"></v-switch>
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="productoDialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProducto()">Guardar</v-btn>
            </v-card-actions>
      </v-card>
    </v-dialog>

<!--
/* ====================================================================== *
        EDIT PRODUCTO STOCK
 * ====================================================================== */
-->

    <v-dialog v-model="productoStockDialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Existencia</v-card-title>
            
            <v-container>
                <v-layout row wrap>
                    <v-flex xs12>
                        <v-text-field ref="currentCBarra" v-model="currentCBarra" label="Código de Barra" @keyup.enter="addProductoStock()">
                        </v-text-field>
                    </v-flex>
                    <v-flex xs12>
                        <v-chip 
                            close 
                            @input="deleteProductoStock(row.id_producto_stock)" 
                            v-for="row in productoStockList" 
                            v-bind:key="row.idProductoStock"
                        >
                            @{{row.cbarra}}
                        </v-chip>

                        <v-alert :value="true" color="info" icon="info" outline v-if="productoStockList.length == 0">
                            No hay productos en existencia
                        </v-alert>
                    </v-flex>
                </v-layout>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="productoStockDialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProductoStockList()">Guardar</v-btn>
            </v-card-actions>
         </v-card>
    </v-dialog>   

<!--
/* ====================================================================== *
        EDIT PRODUCTO IMAGEN
 * ====================================================================== */
-->

    <v-dialog v-model="productoImagenDialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Subir Imagen</v-card-title>
            
            <v-container>
                <v-layout row wrap>
                    <v-flex xs12>
                        <input type="file" ref="imagen" accept="image/*" />
                    </v-flex>
                </v-layout>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="productoImagenDialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProductoImagen()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>    

<!--
/* ====================================================================== *
        IMPORT PRODUCTO LIST
 * ====================================================================== */
-->

    <v-dialog v-model="importProductoListDialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Subir Excel</v-card-title>
            
            <v-container>
                <v-layout row wrap>
                    <v-flex xs12>
                        <input type="file" ref="excel" accept=".xlsx, .xls, .csv" />
                    </v-flex>
                </v-layout>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="importProductoListDialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProductolistFromExcel()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>           

    @push('bottom_scripts')
	    <script src="{{ asset('js/productos.js') }}"></script>
	@endpush
</div>
@endsection
