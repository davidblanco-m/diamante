<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="newActividad()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Actividad</v-card-title>
            
            <v-form ref="actividadForm">
                <v-container grid-list-xl>
                    <v-row dense>

                        <v-col cols="12" sm="12" md="12">
                            <v-text-field 
                                v-model="actividad.descripcion" 
                                :rules="[maxCharsLong]" 
                                label="descripción" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="12">
                            <v-text-field 
                                v-model="actividad.comentarios" 
                                :rules="[maxCharsLong]" 
                                label="Comentarios" 
                            ></v-text-field>
                        </v-col>

                    </v-row>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="saveActividad()">Guardar</v-btn>
            </v-card-actions>
      	</v-card>
    </v-dialog>

</div>
</template>

<script>
    import { mask } from 'vue-the-mask'

    export default {
        props: ['usuario', 'date'],

        data(){
            return {
                dialog        		: false,
		        datepickerDialog   	: false,
		        actividad           : {},
		        saveUrl       		: '',

		        /* Form Rules */

		        required            : v => !!v || 'Este campo es obligatorio',
		        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
                maxCharsLong        : v => !v || (!!v && v.length <= 800) || 'Debes escribir menos de 800 caracteres',
		        email               : v => !!v && /.+@.+/.test(v) || 'El e-mail debe ser válido',
                number              : v => !!v && ( !isNaN(v-parseFloat(v)) ) || 'Solo puedes ingresar números',
                mask                : '(###)-###-####',
                telefono            : v => (!!v && ( v.length == 14 || 'El teléfono debe tener 10 números')) || true,
            }
        },

        mounted() {
            Global.$on('editActividad', (id_actividad) => {
            	this.editActividad(id_actividad);
            });
        },

        methods: {
            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            newActividad : function(){
	            this.actividad      = { id_usuario : this.usuario.id_usuario, fecha : this.date, descripcion : '', comentarios : '' };
	            this.dialog        = true;
	            this.saveUrl       = 'actividades/insertActividad';

                setTimeout(() => { this.$refs.actividadForm.resetValidation(); }, 1);
	        },

	        editActividad : function(id_actividad){
	            this.saveUrl   = 'actividades/updateActividad';
	            
	            this.$root.block_ui();
	            axios.post('actividades/getActividad', {
	                id_actividad : id_actividad
	            }).then(response => {
	                this.actividad     = response.data;
	                this.dialog        = true;

                    setTimeout(() => { this.$refs.actividadForm.resetValidation(); }, 1);
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveActividad : function(){
	            if (this.$refs.actividadForm.validate()) {
	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'actividad' : this.actividad
	                }).then(response => {
	                    this.dialog    = false;
	                    Global.$emit('getData');

	                    this.$root.show_message('success', 'La actividad fue guardada correctamente');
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