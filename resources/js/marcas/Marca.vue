<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="newMarca()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Marca</v-card-title>
            
            <v-form ref="marcaForm">
                <v-container grid-list-xl>
                    <v-row dense>
                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="marca.marca" 
                                :rules="[required, maxChars]" 
                                label="Marca" 
                                ref="marcaNombre"
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="marca.nombre_responsable" 
                                :rules="[required, maxChars]" 
                                label="Nombre del Responsable" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="marca.lugar_nacimiento" 
                                :rules="[required, maxChars]" 
                                label="Lugar de Nacimiento" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-dialog
                                v-model="datepickerDialog"
                                width="290px"
                            >
                                <template v-slot:activator="{ on }">
                                    <v-text-field
                                        :value="formattedDate(marca.fecha_nacimiento)"
                                        label="Fecha de Nacimiento"
                                        prepend-icon="event"
                                        readonly
                                        v-on="on"
                                    ></v-text-field>
                                </template>
                                <v-date-picker 
                                    ref="datepicker" 
                                    v-model="marca.fecha_nacimiento" 
                                    :max="new Date().toISOString().substr(0, 10)"
                                    min="1950-01-01"
                                    @change="datepickerDialog = false"
                                    scrollable
                                    locale="es-mx"
                                >
                                    <v-spacer></v-spacer>
                                    <v-btn text color="primary" @click="datepickerDialog = false">Cancelar</v-btn>
                                    <v-btn text color="primary" @click="datepickerDialog = false">OK</v-btn>
                                </v-date-picker>
                            </v-dialog>
                        </v-col>

                        <v-col cols="12" sm="12" md="2">
                           <v-select
                                :items="[
                                    { value: '521', text: 'MX' },
                                    { value: '1', text: 'USA' },
                                ]"
                                item-text="text"
                                item-value="value"
                                v-model="marca.celular_pais"
                                label="Pais"
                            ></v-select>
                        </v-col>  

                        <v-col cols="12" sm="12" md="4">
                            <v-text-field 
                                v-model="marca.celular" 
                                v-mask="mask"
                                :rules="[required, maxChars, telefono]" 
                                label="Celular" 
                            ></v-text-field>
                        </v-col>   
                        
                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="marca.email" 
                                :rules="[required, maxChars, email]" 
                                label="Email" 
                            ></v-text-field>
                        </v-col>

                         <v-col cols="12" sm="12" md="12">
                            <v-text-field 
                                v-model="marca.comentarios" 
                                :rules="[maxCharsLong]" 
                                label="Comentarios" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-switch v-model="marca.status" label="Estado"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-switch v-model="marca.puntodiamante" label="Punto diamante"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-switch v-model="marca.ajuste" label="Ajuste de Mensualidad"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-switch v-model="marca.comision_efectivo" label="Comisión en venta con efectivo"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-select
                                :items="[
                                    { value: 'normal', text: 'Normal' },
                                    { value: 'porcentaje', text: 'Porcentaje' },
                                ]"
                                item-text="text"
                                item-value="value"
                                v-model="marca.plan"
                                label="Plan"
                            ></v-select>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="marca.mensualidad" 
                                :rules="[required, maxChars, number]" 
                                label="Mensualidad" 
                            ></v-text-field>
                        </v-col>
                    </v-row>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="saveMarca()">Guardar</v-btn>
            </v-card-actions>
      	</v-card>
    </v-dialog>

</div>
</template>

<script>
    import { mask } from 'vue-the-mask'

    export default {
        data(){
            return {
                dialog        		: false,
		        datepickerDialog   	: false,
		        marca              	: {},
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
            Global.$on('editMarca', (id_marca) => {
            	this.editMarca(id_marca);
            });
        },

        watch: {
	        datepickerDialog (val) { // set datepicker to open in year
	            val && setTimeout(() => (this.$refs.datepicker.activePicker = 'YEAR'))
	        }
	    },

        methods: {
            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            newMarca : function(){
	            this.marca     = { status : true, };
	            this.dialog    = true;
	            this.saveUrl   = 'marcas/insertMarca';

                setTimeout(() => { this.$refs.marcaForm.resetValidation(); }, 1);
                
	        },

	        editMarca : function(id_marca){
	            this.saveUrl   = 'marcas/updateMarca';
	            
	            this.$root.block_ui();
	            axios.post('marcas/getMarca', {
	                id_marca : id_marca
	            }).then(response => {
	                this.marca         = response.data;
	                this.dialog        = true;

                    setTimeout(() => { this.$refs.marcaForm.resetValidation(); }, 1);
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveMarca : function(){
	            if (this.$refs.marcaForm.validate()) {
	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'marca' : this.marca
	                }).then(response => {
	                    this.dialog    = false;
	                    Global.$emit('getMarcaList');

	                    this.$root.show_message('success', 'La marca fue guardada correctamente');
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