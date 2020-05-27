<template>
<div>

	<v-btn fab bottom right dark fixed @click.stop="newProducto()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Producto</v-card-title>
            
            <v-form ref="productoForm">
                <v-container grid-list-xl>
                    <v-row dense>
                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="producto.nombre" 
                                :rules="[required, maxChars]" 
                                label="Nombre" 
                                ref="productoNombre"
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="producto.precio" 
                                :rules="[required, maxChars]" 
                                label="Precio" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="12">
                            <v-text-field 
                                v-model="producto.descripcion" 
                                label="Descripción" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="3">
                            <v-switch v-model="producto.status" label="Status"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="3">
                            <v-switch v-model="producto.maneja_stock" label="¿Maneja Stock?"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="6" v-if="!producto.maneja_stock">
                            <v-text-field 
                                v-model="producto.cbarra" 
                                :rules="[required, maxChars]" 
                                label="Código de Barra Único" 
                            ></v-text-field>
                        </v-col>
                    </v-row>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="saveProducto()">Guardar</v-btn>
            </v-card-actions>
      </v-card>
    </v-dialog>

</div>
</template>

<script>
    export default {
        props: ['marca'],

        data(){
            return {
            	dialog          : false,
		        producto        : {},
		        saveUrl         : '',

		        /* Form Rules */

		        required            : v => !!v || 'Este campo es obligatorio',
		        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
            }
        },

        mounted() {
            Global.$on('newProducto', () => {
                this.newProducto();
            });
            Global.$on('editProducto', (id_producto) => {
            	this.editProducto(id_producto);
            });
        },

        methods: {
	        newProducto : function(){
	            this.producto  	= { status : true, maneja_stock : true, id_marca: this.marca.id_marca };
	            this.dialog     = true;
	            this.saveUrl   	= 'productos/insertProducto';

                setTimeout(() => { this.$refs.productoForm.resetValidation(); }, 1);
	            setTimeout(() => { this.$refs.productoNombre.focus(); }, 200);
	        },

	        editProducto : function(id_producto){
	            this.saveUrl   = 'productos/updateProducto';
	            
	            this.$root.block_ui();
	            axios.post('productos/getProducto', {
	                id_producto : id_producto
	            }).then(response => {
	                this.producto           = response.data;
	                this.dialog     = true;

                    setTimeout(() => { this.$refs.productoForm.resetValidation(); }, 1);
                    setTimeout(() => { this.$refs.productoNombre.focus(); }, 200);
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveProducto : function(){
	            if (this.$refs.productoForm.validate()) {

                    if(this.producto.maneja_stock){
                       this.producto.cbarra = ''; 
                    }

	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'producto' : this.producto
	                }).then(response => {

                        if(response.data == 'cbarra_exists'){
                            this.$root.show_message('error', 'El código de barra ya lo tiene otro producto diferente');
                        }else{

                            this.dialog    = false;
                            Global.$emit('getProductoList');

                            if(this.saveUrl == 'productos/insertProducto' && this.producto.maneja_stock){
                                Global.$emit('addProductoStock', response.data);
                            }

                            this.$root.show_message('success', 'El producto fue guardado correctamente');

                        }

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