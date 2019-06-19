<template>
<div>

	<v-dialog v-model="dialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Agregar Existencia</v-card-title>
            
            <v-container>
                <v-layout row wrap>
                    <v-flex xs12>
                        <v-text-field ref="cbarra" v-model="cbarra" label="Código de Barra" @keyup.enter="newCbarra()">
                        </v-text-field>
                    </v-flex>
                    <v-flex xs12>
                        <v-chip v-for="row in productoStockList" v-bind:key="row.id_producto_stock">
                            {{row.cbarra}}
                        </v-chip>

                        <v-alert :value="true" color="info" icon="info" outline v-if="productoStockList.length == 0">
                            Escanea un código de barra
                        </v-alert>
                    </v-flex>
                </v-layout>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="insertProductoStockList()">Guardar</v-btn>
            </v-card-actions>
         </v-card>
    </v-dialog>  

</div>
</template>

<script>
    export default {
        data(){
            return {
            	dialog     					: false,
		        current_id_product       	: '',
		        cbarra           			: '',
		        productoStockList       	: [],
            }
        },

        mounted() {
            Global.$on('addProductoStock', (id_producto) => {
            	this.addProductoStock(id_producto);
            });
        },

        methods: {
	        addProductoStock : function(id_producto){
	            this.current_id_product  	= id_producto;
	            this.cbarra      			= '';
	            this.dialog        			= true;
	            this.productoStockList 		= [];

	            setTimeout(()=>{ $(this.$refs.cbarra.$el).find('input').focus(); }, 200)
	        },

	        newCbarra : function(){
	            this.productoStockList.push({ 
	                id_producto         : this.current_id_product, 
	                cbarra              : this.cbarra 
	            });

	            this.cbarra = '';
	        },

	        insertProductoStockList : function(id_producto){
	        	if(this.productoStockList.length == 0){
	        		alert('Debes agregar algún producto');
	        		return;
	        	}

	            this.$root.block_ui();
	            axios.post('productos/insertProductoStockList', {
	                'id_producto'       	: this.current_id_product,
	                'productoStockList' 	: this.productoStockList
	            }).then(response => {
	            	if(response.data == ''){ // no errors
	                	this.dialog        = false;
	                	Global.$emit('getProductoList');
	                	this.$root.show_message('success', 'La existencia del producto fue guardada correctamente');
	                }else{ // errors found :(
	                	this.$root.show_message('error', response.data);
	                }
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },
	    },
    }
</script>