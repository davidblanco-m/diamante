<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="newCorte()">
	    <v-icon>add</v-icon>
	</v-btn>

	<v-dialog v-model="nuevoCorteDialog" width="800px">
	    <v-card>
	        <v-card-title class="grey lighten-4 py-4 title">Nuevo Corte</v-card-title>
	        
	        <v-form ref="nuevoCorteForm">
	            <v-container>
	                <v-layout row wrap>
	                    <v-flex xs12 sm12>
	                        <v-select 
	                            v-model="corte.id_caja"
	                            :items="cajaList" 
	                            item-text="nombre" 
	                            item-value="id_caja" 
	                            label="Caja"
	                            :rules="[required]" 
	                        >
	                        </v-select>
	                    </v-flex>
	                    <v-flex xs12 sm12>
	                        <v-text-field 
	                            v-model="corte.cantidad_inicial" 
	                            label="Cantidad Inicial" 
	                        ></v-text-field>
	                    </v-flex>
	                </v-layout>
	            </v-container>
	        </v-form>

	        <v-card-actions>
	            <v-spacer></v-spacer>
	            <v-btn flat color="primary" @click="nuevoCorteDialog = false;">Cancelar</v-btn>
	            <v-btn flat @click="insertCorte()">Guardar</v-btn>
	        </v-card-actions>
	  	</v-card>
	</v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
                nuevoCorteDialog    : false,
				cajaList            : [],
				corte               : {},

		        /* Form Rules */

		        required            : v => !!v || 'Este campo es obligatorio',
            }
        },

        mounted() {
            
        },

        methods: {
            newCorte : function(){
	            this.$root.block_ui();
	            axios.post('corte/getCajaList').then(response => {
	                this.cajaList           = response.data;
	                this.corte              = { id_caja : this.cajaList[0].id_caja };
	                this.nuevoCorteDialog   = true;

	                this.$refs.nuevoCorteForm.resetValidation();
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        insertCorte : function(){
	            if (this.$refs.nuevoCorteForm.validate()) {
	                this.$root.block_ui();
	                axios.post('corte/insertCorte', {
	                    'corte' : this.corte
	                }).then(response => {
	                    this.nuevoCorteDialog  = false;
	                    this.getCorte();

	                    this.$root.show_message('success', 'El corte fue guardado correctamente');
	                }).catch(error => {
	                    this.$root.show_message('error', 'Oops! Algo salió mal');
	                }).then(() => {
	                    this.$root.unblock_ui();
	                });
	            }
	        }
        },
    }
</script>                