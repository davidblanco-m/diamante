<template>
<div>

    <h1>Productos</h1>

    <br>

<!-- peregrinas
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->
    
    <v-row>
        <v-col class="grow">
            <v-autocomplete 
                v-model="currentMarca" 
                :items="marcaList" 
                item-text="marca" 
                label="Marca" 
                outlined
                hide-details
                :return-object="true"
                @change="getProductoList()"
            >
            </v-autocomplete>
        </v-col>
        <v-col class="grow" v-if="currentMarca!='' && currentMarca!=null">

            <span class="marca_producto">
                <v-text-field
                    v-model.lazy="cbarra"
                    append-icon="line_weight"
                    label="Código de Barra"
                    outlined
                    hide-details
                    ref="cbarra"
                    @keyup.enter="searchProducto()"
              ></v-text-field>
          </span>

        </v-col>
    </v-row>

    <br>

    <v-alert :value="true" color="info" icon="info" outlined v-if="currentMarca=='' || currentMarca==null">
        Selecciona una marca
    </v-alert>

<!--
/* ====================================================================== *
        PRODUCTO LIST
 * ====================================================================== */
-->    

	<v-card v-if="currentMarca!='' && currentMarca!=null">
        <v-card-title class="pa-0">
            
            <v-container>
        	   <v-row dense>
                    <v-col cols="12" sm="12" md="8">
                        <v-text-field
    		                v-model.lazy="search"
    		                append-icon="search"
    		                label="Buscar"
    		                single-line
    		                hide-details
    		                filled
		              ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="12" md="4">
                    	<v-select
                    		hide-details
    		                v-model="status"
    		                :items="[{value: 1, text: 'Activo'}, {value: 0, text: 'Inactivo'}]"
    		                item-text="text" 
    		                item-value="value" 
    		                label="Status"
    		                filled
    		                @change="getProductoList()"
    		            >
    		            </v-select>
                    </v-col>
                </v-row>
            </v-container>

        </v-card-title>

        <v-data-table
            :headers="[
                { text: 'ID', value: 'id_producto' },
                { text: 'Nombre', value: 'nombre', width: '25%' },
                { text: 'Descripción', value: 'descripcion', width: '35%' },
                { text: 'Precio', value: 'precio' },
                { text: '¿Maneja Stock?', value: 'maneja_stock', align: 'center'},
                { text: 'Existencia', value: 'existencia', align: 'center' },
                { text: 'Acciones', value: 'acciones', align: 'right', sortable: false },
            ]"
            :items="productoList"
            :search="search"
            :sort-by="'id_producto'"
            :sort-desc="true"
            :mobile-breakpoint="0"
            :items-per-page="20"
            :footer-props="{
              'items-per-page-options':[15, 20, 30, 50]
            }"
        >
            <template v-slot:item.nombre="{ item }">
                <div>{{ item.nombre }}</div>
                <small v-show="!item.maneja_stock">cbarra: {{item.cbarra}}</small>
            </template>

            <template v-slot:item.maneja_stock="{ item }">
                <v-chip color="green" small dark v-show="item.maneja_stock">
                    Si
                </v-chip>
                <v-chip color="blue" small dark v-show="!item.maneja_stock">
                    No
                </v-chip>
            </template>

            <template v-slot:item.existencia="{ item }">
                {{ item.producto_stock_list.length }}
            </template>

            <template v-slot:item.acciones="{ item }">
                <div class="text-no-wrap">
                    <button v-if="item.maneja_stock" type="button" class="mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default" @click="getProductoStock(item.id_producto)">
                        <span class="v-btn__content">
                            <i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">list_alt</i>
                        </span>
                    </button> 

                    <button v-if="item.maneja_stock" type="button" class="mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default" @click="addProductoStock(item.id_producto)">
                        <span class="v-btn__content">
                            <i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">cloud_upload</i>
                        </span>
                    </button> 

                    <button v-if="item.maneja_stock" type="button" class="mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default" @click="removeProductoStock(item.id_producto)">
                        <span class="v-btn__content">
                            <i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">cloud_download</i>
                        </span>
                    </button> 

                    <button type="button" class="mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default" @click="editProducto(item.id_producto)">
                        <span class="v-btn__content">
                            <i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">edit</i>
                        </span>
                    </button> 

                    <button type="button" class="mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default" @click="deleteProducto(item.id_producto)">
                        <span class="v-btn__content">
                            <i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">delete</i>
                        </span>
                    </button>
                </div>
            </template>
        </v-data-table>
        
    </v-card>
    
    <div v-show="currentMarca!='' && currentMarca!=null">
        <producto :marca="currentMarca"></producto>
        <import-producto-list :marca="currentMarca"></import-producto-list>
        <producto-stock-get></producto-stock-get>
        <producto-stock-add></producto-stock-add>
        <producto-stock-remove></producto-stock-remove>
    </div>

</div>
</template>

<script>
    export default {
        data(){
            return {
                currentMarca            : '',
                marcaList               : [],
                cbarra                  : '',

            	status       	         : 1,
                search                   : '',
		        productoList             : [],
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
                this.$root.block_ui();
                axios.post('productos/getData').then(response => {
                    this.marcaList              = response.data['marcaList'];
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getProductoList : function(){
                if(this.currentMarca != '' && this.currentMarca != null){
                    this.$root.block_ui();
                    axios.post('productos/getProductoList', {
                        'id_marca'  : this.currentMarca.id_marca,
                        'status'    : this.status
                    }).then(response => {
                        //this.search         = '';
                        this.productoList   = response.data;

                        setTimeout(() => { this.$refs.cbarra.focus(); }, 200);
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops! Algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });
                }
            },

            searchProducto : function(){
                if(this.currentMarca != '' && this.currentMarca != null){
                    this.$root.block_ui();
                    axios.post('productos/searchProducto', {
                        'id_marca'  : this.currentMarca.id_marca,
                        'cbarra'    : this.cbarra
                    }).then(response => {
                        
                        if(response.data['msg'] === 'new_producto'){
                            Global.$emit('newProducto');
                        }else if(response.data['msg'] === 'found_in_stock'){
                            Global.$emit('addProductoStock', response.data['producto'].id_producto);
                        }else if(response.data['msg'] === 'found_without_stock'){
                            Global.$emit('editProducto', response.data['producto'].id_producto);
                        }else{
                            this.$root.show_message('error', response.data['msg']);
                        }
                        
                        this.cbarra = '';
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

            removeProductoStock : function(id_producto){
                Global.$emit('removeProductoStock', id_producto);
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