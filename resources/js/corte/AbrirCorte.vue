<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="abrirCorte()">
	    <v-icon>add</v-icon>
	</v-btn>

	<v-dialog v-model="dialog" width="340px">
	    <v-card>
	        <v-card-title class="grey lighten-4 py-4 title">Nuevo Corte</v-card-title>
	        
            <v-container>
                <v-text-field 
                    v-model="corte.cantidad_inicial" 
                    label="Cantidad Inicial" 
                ></v-text-field>
            </v-container>

	        <v-card-actions>
	            <v-spacer></v-spacer>
	            <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
	            <v-btn text @click="insertCorte()">Guardar</v-btn>
	        </v-card-actions>
	  	</v-card>
	</v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
                dialog    	: false,
				corte       : {},

		        /* Form Rules */

		        required            : v => !!v || 'Este campo es obligatorio',
            }
        },

        mounted() {
            
        },

        methods: {
            abrirCorte : function(){
	            this.corte      = {};
                this.dialog     = true;
	        },

	        insertCorte : function(){
                this.$root.block_ui();
                axios.post('corte/insertCorte', {
                    'corte' : this.corte
                }).then(response => {
                    this.dialog  = false;
                    Global.$emit('getInitData');

                    this.$root.show_message('success', 'El corte fue guardado correctamente');
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
	        }
        },
    }
</script>                