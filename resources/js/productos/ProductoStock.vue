<template>
<div>

	<v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Existencia</v-card-title>
            
            <v-container>
                <v-layout row wrap>
                    <v-flex xs12>
                        <v-text-field ref="cbarra" v-model="cbarra" label="Código de Barra" @keyup.enter="addProductoStock()">
                        </v-text-field>
                    </v-flex>
                    <v-flex xs12>
                        <v-chip 
                            close 
                            @input="deleteProductoStock(row.id_producto_stock)" 
                            v-for="row in productoStockList" 
                            v-bind:key="row.idProductoStock"
                        >
                            {{row.cbarra}}
                        </v-chip>

                        <v-alert :value="true" color="info" icon="info" outline v-if="productoStockList.length == 0">
                            No hay productos en existencia
                        </v-alert>
                    </v-flex>
                </v-layout>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProductoStockList()">Guardar</v-btn>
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
		        currend_id_producto_stock  	: 1,
		        cbarra           			: '',
		        productoStockList       	: [],
            }
        },

        mounted() {
            Global.$on('productoStock', (id_producto) => {
            	this.productoStock(id_producto);
            });
        },

        methods: {
	        productoStock : function(id_producto){
	            this.current_id_product  = id_producto;
	            this.cbarra      = '';

	            this.$root.block_ui();
	            axios.post('productos/getProductoStockList', {
	                id_producto : id_producto
	            }).then(response => {
	                this.productoStockList 	= response.data;
	                this.dialog        		= true;

	                setTimeout(()=>{ $(this.$refs.cbarra.$el).find('input').focus(); }, 200)
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        addProductoStock : function(){
	            this.productoStockList.push({ 
	                id_producto_stock   : this.currend_id_producto_stock * -1, 
	                id_producto         : this.current_id_product, 
	                cbarra              : this.cbarra 
	            });

	            this.currend_id_producto_stock++;
	            this.cbarra = '';
	        },

	        deleteProductoStock : function(id_producto_stock){
	            this.productoStockList = this.productoStockList.filter(obj => obj.id_producto_stock != id_producto_stock);
	        },

	        saveProductoStockList : function(id_producto){
	            this.$root.block_ui();
	            axios.post('productos/saveProductoStockList', {
	                'id_producto'       : this.current_id_product,
	                'productoStockList' : this.productoStockList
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