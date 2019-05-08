<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="newTipoproducto()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Tipo de Producto</v-card-title>
            
            <v-form ref="tipoproductoForm">
                <v-container>
                    <v-layout row wrap>
                        <v-flex xs12 sm8>
                            <v-text-field 
                                v-model="tipoproducto.nombre" 
                                :rules="[required, maxChars]" 
                                label="Nombre" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm4>
                            <v-switch v-model="tipoproducto.status" label="Estado"></v-switch>
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveTipoproducto()">Guardar</v-btn>
            </v-card-actions>
      	</v-card>
    </v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
                dialog      	: false,
				tipoproducto    : {},
				saveUrl     	: '',

				/* Form Rules */

				required            : v => !!v || 'Este campo es obligatorio',
				maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
            }
        },

        mounted() {
            Global.$on('editTipoproducto', (id_tipoproducto) => {
                this.editTipoproducto(id_tipoproducto);
            });
        },

        methods: {
            newTipoproducto : function(){
	            this.$refs.tipoproductoForm.resetValidation();
	            this.tipoproducto          = { status : true, };
	            this.dialog    = true;
	            this.saveUrl   = 'tiposproductos/insertTipoproducto';
	        },

	        editTipoproducto : function(id_tipoproducto){
	            this.$refs.tipoproductoForm.resetValidation();
	            this.saveUrl   = 'tiposproductos/updateTipoproducto';
	            
	            this.$root.block_ui();
	            axios.post('tiposproductos/getTipoproducto', {
	                id_tipoproducto : id_tipoproducto
	            }).then(response => {
	                this.tipoproducto          = response.data;
	                this.dialog    = true;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveTipoproducto : function(){
	            if (this.$refs.tipoproductoForm.validate()) {
	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'tipoproducto' : this.tipoproducto
	                }).then(response => {
	                    this.dialog    = false;
	                    Global.$emit('getTipoproductoList');

	                    this.$root.show_message('success', 'El tipo de producto fue guardado correctamente');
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