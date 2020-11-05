<template>
<div>

	<v-dialog v-model="dialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Existencia Actual <br>{{current_producto.nombre}} | ${{current_producto.precio}}</v-card-title>
            
            <v-container>
                <v-simple-table>
                    <thead>
                        <tr>
                            <th class="text-left">Código de Barra</th>
                            <th class="text-left">Fecha</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in productoStockList" :key="item.name">
                            <td>{{ item.cbarra }}</td>
                            <td>{{ item.created_at }}</td>
                        </tr>
                    </tbody>
                </v-simple-table>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cerrar</v-btn>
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
                current_producto            : '',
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
                    this.current_producto   = response.data['producto']
	                this.productoStockList 	= response.data['productoStockList'];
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