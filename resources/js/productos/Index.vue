<template>
<div>

    <h1>Productos</h1>

    <br>

<!-- peregrinas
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
        PRODUCTO LIST
 * ====================================================================== */
-->    

	<v-card v-if="currentMarca!='' && currentMarca!=null">
        <v-card-title class="pa-0">

        	<v-layout row wrap>
                <v-flex xs12 sm8 class="pa-2">
                    <v-text-field
		                v-model.lazy="search"
		                append-icon="search"
		                label="Buscar"
		                single-line
		                hide-details
		                box
		            ></v-text-field>
                </v-flex>
                <v-flex xs12 sm4 class="pa-2">
                	<v-select
                		hide-details
		                v-model="status"
		                :items="[{value: 1, text: 'Activo'}, {value: 0, text: 'Inactivo'}]"
		                item-text="text" 
		                item-value="value" 
		                label="Status"
		                box
		                @change="getProductoList()"
		            >
		            </v-select>
                </v-flex>
            </v-layout>

        </v-card-title>
        <v-data-table
            :headers="[
                { text: 'ID', value: 'id_producto' },
                { text: 'Nombre', value: 'nombre' },
                { text: 'Descripción', value: 'descripcion' },
                { text: 'Precio', value: 'precio' },
                { text: 'Tipo de Producto', value: 'tipoproducto' },
                { text: 'Existencia', value: 'existencia', align: 'center' },
                { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
            ]"
            :items="productoList"
            :search="search"
            :rows-per-page-items="[50, 80, 100]"
            :pagination.sync="pagination"
            :custom-sort="customSort"
            hide-actions
        >
            <template v-slot:items="props">
                <td>{{ props.item.id_producto }}</td>
                <td>{{ props.item.nombre }}</td>
                <td>{{ props.item.descripcion }}</td>
                <td>{{ props.item.precio }}</td>
                <td>{{ props.item.tipoproducto.nombre }}</td>
                <td class="text-xs-center">{{ props.item.producto_stock_list.length }}</td>
                <td class="justify-center layout">
                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="getProductoStock(props.item.id_producto)" class="mr-0 ml-0" v-on="on">
                                <v-icon small>list_alt</v-icon>
                            </v-btn>
                        </template>
                        <span>Ver existencia</span>
                    </v-tooltip>

                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="addProductoStock(props.item.id_producto)" class="mr-0 ml-0" v-on="on">
                                <v-icon small>cloud_upload</v-icon>
                            </v-btn>
                        </template>
                        <span>Agregar existencia</span>
                    </v-tooltip>

                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <v-btn icon @click="deleteProductoStock(props.item.id_producto)" class="mr-0 ml-0" v-on="on">
                                <v-icon small>cloud_download</v-icon>
                            </v-btn>
                        </template>
                        <span>Eliminar existencia</span>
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
    
    <save-producto v-show="currentMarca!='' && currentMarca!=null" :marca="currentMarca" :tipoproductoList="tipoproductoList"></save-producto>
    <import-producto-list v-show="currentMarca!='' && currentMarca!=null" :marca="currentMarca"></import-producto-list>
    <get-producto-stock></get-producto-stock>    
    <add-producto-stock></add-producto-stock>    
    <delete-producto-stock></delete-producto-stock>    

</div>
</template>

<script>
    export default {
        data(){
            return {
                pagination: {
                    'sortBy'       : 'id_producto',
                    'descending'   : true,
                    'rowsPerPage'  : -1
                },

                currentMarca            : '',
                marcaList               : [],
                tipoproductoList        : [],

            	status       	         : 1,
                search                   : '',
		        productoList              : [],
            }
        },

        mounted() {
            this.getData();

            Global.$on('getProductoList', () => {
            	this.getProductoList();
            });
        },

        methods: {
            customSort(items, index, isDesc) {
                items.sort((a, b) => {
                    if (index === 'id_producto') {
                        if (!isDesc) {
                            return parseInt(a[index]) < parseInt(b[index]) ? -1 : 1;
                        } else {
                            return parseInt(b[index]) < parseInt(a[index]) ? -1 : 1;
                        }
                    } else {
                        if (!isDesc) {
                            return a[index] < b[index] ? -1 : 1;
                        } else {
                            return b[index] < a[index] ? -1 : 1;
                        }
                    }
                });

                return items;
            },

            getData : function(){
                this.block_ui();
                axios.post('productos/getData').then(response => {
                    this.marcaList              = response.data['marcaList'];
                    this.tipoproductoList       = response.data['tipoproductoList'];
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            },

            getProductoList : function(){
                if(this.currentMarca != '' && this.currentMarca != null){
                    this.$root.block_ui();
                    axios.post('productos/getProductoList', {
                        'id_marca'  : this.currentMarca.id_marca,
                        'status'    : this.status
                    }).then(response => {
                        this.productoList   = response.data;
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops! Algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });
                }
            },

            getProductoStock : function(id_producto){
                Global.$emit('getProductoStock', id_producto);
            },

            addProductoStock : function(id_producto){
                Global.$emit('addProductoStock', id_producto);
            },

            deleteProductoStock : function(id_producto){
                Global.$emit('deleteProductoStock', id_producto);
            },

        	editProducto : function(id_producto){
				Global.$emit('editProducto', id_producto);
        	},

        	deleteProducto : function(id_producto){
	            if(confirm("¿Estás seguro?")){
	                this.$root.block_ui();
	                axios.post('productos/deleteProducto', {
	                    id_producto : id_producto
	                }).then(response => {
	                    this.getProductoList();
	                    
	                    this.$root.show_message('success', 'El producto fue eliminado correctamente');
	                }).catch(error => {
	                    this.$root.show_message('error', 'Oops! Algo salió mal');
	                }).then(() => {
	                    this.$root.unblock_ui();
	                });
	            }
	        },

	    },
    }
</script>