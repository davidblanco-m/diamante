<template>
<div>

	<v-dialog v-model="dialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Existencia Actual</v-card-title>
            
            <v-container>
                <v-data-table 
                     :headers="[
                        { text: 'Código de Barra', value: 'cbarra' },
                        { text: 'Fecha', value: 'fecha' },
                    ]"
                    :items="productoStockList" 
                    :pagination.sync="pagination"
                    hide-actions
                    flat
                >
                    <template v-slot:items="props">
                        <td>{{ props.item.cbarra }}</td>
                        <td>{{ props.item.created_at }}</td>
                    </template>
                </v-data-table>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cerrar</v-btn>
            </v-card-actions>
         </v-card>
    </v-dialog>  

</div>
</template>

<script>
    export default {
        data(){
            return {
            	pagination: {
          			//'sortBy'       : 'importe',
          			//'descending'   : true,
                    'rowsPerPage'  : -1
        		},

            	dialog     					: false,
		        current_id_product       	: '',
		        productoStockList       	: [],
            }
        },

        mounted() {
            Global.$on('getProductoStock', (id_producto) => {
            	this.getProductoStock(id_producto);
            });
        },

        methods: {
	        getProductoStock : function(id_producto){
	            this.current_id_product  = id_producto;

	            this.$root.block_ui();
	            axios.post('productos/getProductoStockList', {
	                id_producto : id_producto
	            }).then(response => {
	                this.productoStockList 	= response.data;
	                this.dialog        		= true;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },
	    },
    }
</script>