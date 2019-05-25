<template>
<div>

	<v-btn fab bottom right dark fixed @click.stop="newProducto()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Producto</v-card-title>
            
            <v-form ref="productoForm">
                <v-container>
                    <v-layout row wrap>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.nombre" 
                                :rules="[required, maxChars]" 
                                label="Nombre" 
                                ref="productoNombre"
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.descripcion" 
                                label="Descripción" 
                            ></v-text-field>
                        </v-flex>

                        <v-flex xs12 sm6>
                            <v-text-field 
                                v-model="producto.precio" 
                                :rules="[required, maxChars]" 
                                label="Precio" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm6>
                            <v-select 
                                v-model="producto.id_tipoproducto"
                                :items="tipoproductoList" 
                                item-text="nombre" 
                                item-value="id_tipoproducto" 
                                label="Tipo de Producto"
                                :rules="[required]" 
                            >
                            </v-select>
                        </v-flex>

                        <v-flex xs12 sm12>
                            <v-switch v-model="producto.status" label="Status"></v-switch>
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProducto()">Guardar</v-btn>
            </v-card-actions>
      </v-card>
    </v-dialog>

</div>
</template>

<script>
    export default {
        props: ['marca', 'tipoproductoList'],

        data(){
            return {
            	dialog          : false,
		        producto        : {},
		        saveUrl         : '',

		        /* Form Rules */

		        required            : v => !!v || 'Este campo es obligatorio',
		        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
		        email               : v => !!v && /.+@.+/.test(v) || 'El e-mail debe ser válido',
            }
        },

        mounted() {
            Global.$on('editProducto', (id_producto) => {
            	this.editProducto(id_producto);
            });
        },

        methods: {
	        newProducto : function(){
	            this.$refs.productoForm.resetValidation();
	            this.producto  	= { status : true, id_marca: this.marca.id_marca };
	            this.dialog     = true;
	            this.saveUrl   	= 'productos/insertProducto';

	            setTimeout(()=>{ $(this.$refs.productoNombre.$el).find('input').focus(); }, 200)
	        },

	        editProducto : function(id_producto){
	            this.$refs.productoForm.resetValidation();
	            this.saveUrl   = 'productos/updateProducto';
	            
	            this.$root.block_ui();
	            axios.post('productos/getProducto', {
	                id_producto : id_producto
	            }).then(response => {
	                this.producto           = response.data;
	                this.dialog     = true;

	                setTimeout(()=>{ $(this.$refs.productoNombre.$el).find('input').focus(); }, 200)
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveProducto : function(){
	            if (this.$refs.productoForm.validate()) {
	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'producto' : this.producto
	                }).then(response => {
	                    this.dialog    = false;
	                    Global.$emit('getProductoList');

	                    this.$root.show_message('success', 'El producto fue guardado correctamente');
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