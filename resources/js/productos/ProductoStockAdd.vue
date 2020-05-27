<template>
<div>

	<v-dialog v-model="dialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Agregar Existencia <br>{{current_producto.nombre}} | ${{current_producto.precio}}</v-card-title>
            
            <v-container>
                
                <v-text-field ref="cbarra" v-model="cbarra" label="Código de Barra" @keyup.enter="newCbarra()"></v-text-field>
                
                <v-chip 
                	close 
                	@click:close="deleteCbarra(row.id_producto_stock)" 
                	v-for="row in productoStockList" 
                	v-bind:key="row.id_producto_stock" 
                	class="ma-1"
                >
                    {{row.cbarra}}
                </v-chip>

                <v-alert :value="true" color="info" icon="info" outlined v-if="productoStockList.length == 0">
                    Escanea un código de barra
                </v-alert>
                    
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="insertProductoStockList()">Guardar</v-btn>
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
		        current_producto 			: '',
		        cbarra           			: '',
		        productoStockList       	: [],
		        id_producto_stock 			: 1,
            }
        },

        mounted() {
            Global.$on('addProductoStock', (id_producto) => {
            	this.addProductoStock(id_producto);
            });
        },

        methods: {
	        addProductoStock : function(id_producto){
	        	this.$root.block_ui();
	            axios.post('productos/getProducto', {
	                id_producto : id_producto
	            }).then(response => {
	                this.current_producto       = response.data;
	                
	                this.current_id_product  	= id_producto;
		            this.cbarra      			= '';
		            this.dialog        			= true;
		            this.productoStockList 		= [];
		            this.id_producto_stock 		= 1;

		            setTimeout(()=>{ this.$refs.cbarra.focus(); }, 200)

	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        newCbarra : function(){
	            this.productoStockList.push({ 
	            	id_producto_stock 	: this.id_producto_stock++,
	                id_producto         : this.current_id_product, 
	                cbarra              : this.cbarra 
	            });

	            this.cbarra = '';
	        },

	        deleteCbarra : function(id_producto_stock){
                this.productoStockList = this.productoStockList.filter((obj) => { return obj.id_producto_stock+'' != id_producto_stock+''; });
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