<template>
<div>

	<v-dialog v-model="dialog" width="500px">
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
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProductoImagen()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>    

</div>
</template>

<script>
    export default {
        data(){
            return {
            	dialog          	: false,
		        current_id_producto : '',
            }
        },

        mounted() {
            Global.$on('uploadProductoImagen', (id_producto) => {
            	this.uploadProductoImagen(id_producto);
            });
        },

        methods: {
	        uploadProductoImagen : function(id_producto){
	            this.current_id_producto    = id_producto;
	            this.dialog   				= true;

	            /* Reset file input */
	            
	            this.$refs.imagen.type      = 'text';
	            this.$refs.imagen.type      = 'file';
	        },

	        saveProductoImagen : function(){
	            var formData = new FormData();
	            formData.append('id_producto', this.current_id_producto)
	            formData.append('imagen', this.$refs.imagen.files[0]);

	            this.$root.block_ui();
	            axios.post('productos/saveProductoImagen', 
	                formData,
	                { headers: { 'Content-Type': 'multipart/form-data' } },
	            ).then(response => {
	                this.dialog = false;
	                Global.$emit('getProductoList');

	                this.$root.show_message('success', 'La imagen del producto fue guardada correctamente');
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });        
	        },
	    },
    }
</script>