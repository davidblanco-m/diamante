<template>
<div>
	
    <!--
	<v-btn fab bottom right dark fixed @click.stop="dialog = true;">
	    <v-icon>close</v-icon>
	</v-btn>
    --> 

	<v-dialog v-model="dialog" width="280px">
	    <v-card>
	        <v-card-title class="grey lighten-4 py-4 title">Cerrar Corte</v-card-title>
	        
            <v-container>
                ¿Estás seguro?
            </v-container>

	        <v-card-actions>
	            <v-spacer></v-spacer>
	            <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
	            <v-btn text @click="cerrarCorte()">Guardar</v-btn>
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
                id_corte    : '',
            }
        },

        mounted() {
            Global.$on('cerrarCorte', (id_corte) => {
                this.confirmarCerrarCorte(id_corte);
            });
        },

        methods: {
            confirmarCerrarCorte : function(id_corte){
                this.id_corte   = id_corte;
                this.dialog     = true;
            },

	        cerrarCorte : function(){
                this.$root.block_ui();
                axios.post('corte/cerrarCorte',{
                    'id_corte' : this.id_corte
                }).then(response => {
                    this.dialog  = false;
                    Global.$emit('getInitData');

                    this.$root.show_message('success', 'El corte fue cerrado correctamente');
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
	        }
        },
    }
</script>                