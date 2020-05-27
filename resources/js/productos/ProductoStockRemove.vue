<template>
<div>

	<v-dialog v-model="dialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Eliminar Existencia <br>{{current_producto.nombre}} | ${{current_producto.precio}}</v-card-title>
            
            <v-container>
                <v-text-field v-model="motivo" label="Motivo" ref="motivo"></v-text-field>
                        
				<v-chip 
                    close 
                    @click:close="deleteCbarra(row.id_producto_stock)" 
                    v-for="row in productoStockList" 
                    v-bind:key="row.idProductoStock"
                    class="ma-1"
                >
                    {{row.cbarra}}
                </v-chip>

                <v-alert :value="true" color="info" icon="info" outlined v-if="productoStockList.length == 0">
                    No hay productos en existencia
                </v-alert>
                    
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="deleteProductoStockList()">Guardar</v-btn>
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
                motivo                      : '',
		        current_id_product       	: '',
                current_producto            : '',
		        productoStockList       	: [],
                productoStockList_todelete  : [],
            }
        },

        mounted() {
            Global.$on('removeProductoStock', (id_producto) => {
            	this.removeProductoStock(id_producto);
            });
        },

        methods: {
	        removeProductoStock : function(id_producto){
	            this.current_id_product         = id_producto;
                this.motivo                     = '';
                this.productoStockList_todelete = [];

	            this.$root.block_ui();
	            axios.post('productos/getProductoStockList', {
	                id_producto : id_producto
	            }).then(response => {
                    this.current_producto   = response.data['producto'];
	                this.productoStockList 	= response.data['productoStockList'];
	                this.dialog        		= true;

                    setTimeout(()=>{ this.$refs.motivo.focus(); }, 200)
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            deleteCbarra : function(id_producto_stock){
                this.productoStockList_todelete.push({ id_producto_stock : id_producto_stock });
                this.productoStockList = this.productoStockList.filter((obj) => { return obj.id_producto_stock+'' != id_producto_stock+''; });
            },

	        deleteProductoStockList : function(id_producto){
                if(this.motivo == ''){
                    alert('El motivo es obligatorio');
                    return;
                }

                if(this.productoStockList_todelete.length == 0){
                    alert('Debes eliminar al menos 1 código de barras');
                    return;
                }

	            this.$root.block_ui();
	            axios.post('productos/deleteProductoStockList', {
	                'id_producto'       : this.current_id_product,
	                'productoStockList' : this.productoStockList_todelete,
                    'motivo'            : this.motivo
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