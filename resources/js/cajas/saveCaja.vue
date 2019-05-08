<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="newCaja()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Caja</v-card-title>
            
            <v-form ref="cajaForm">
                <v-container>
                    <v-layout row wrap>
                        <v-flex xs12 sm8>
                            <v-text-field 
                                v-model="caja.nombre" 
                                ref="cajaNombre"
                                :rules="[required, maxChars]" 
                                label="Nombre" 
                            ></v-text-field>
                        </v-flex>
                        <v-flex xs12 sm4>
                            <v-switch v-model="caja.status" label="Estado"></v-switch>
                        </v-flex>
                    </v-layout>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveCaja()">Guardar</v-btn>
            </v-card-actions>
      	</v-card>
    </v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
                dialog              : false,
		        caja                : {},
		        saveUrl             : '',

		        /* Form Rules */

		        required            : v => !!v || 'Este campo es obligatorio',
		        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
            }
        },

        mounted() {
            Global.$on('editCaja', (id_caja) => {
                this.editCaja(id_caja);
            });
        },

        methods: {
            newCaja : function(){
	            this.$refs.cajaForm.resetValidation();
	            this.caja           = { status : true, };
	            this.dialog         = true;
	            this.saveUrl        = 'cajas/insertCaja';

	            setTimeout(()=>{ $(this.$refs.cajaNombre.$el).find('input').focus(); }, 200)
	        },

	        editCaja : function(id_caja){
	            this.$refs.cajaForm.resetValidation();
	            this.saveUrl   = 'cajas/updateCaja';
	            
	            this.$root.block_ui();
	            axios.post('cajas/getCaja', {
	                id_caja : id_caja
	            }).then(response => {
	                this.caja   = response.data;
	                this.dialog     = true;

	                setTimeout(()=>{ $(this.$refs.cajaNombre.$el).find('input').focus(); }, 200)
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveCaja : function(){
	            if (this.$refs.cajaForm.validate()) {
	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'caja' : this.caja
	                }).then(response => {
	                    this.dialog    = false;
	                    Global.$emit('getCajaList');

	                    this.$root.show_message('success', 'La caja fue guardada correctamente');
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