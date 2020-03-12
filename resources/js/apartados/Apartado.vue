<template>
<div>
	
	<v-btn fab bottom right dark fixed @click.stop="newApartado()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Apartado</v-card-title>
            
            <v-form ref="apartadoForm">
                <v-container grid-list-xl>
                    <v-row dense>
                        <v-col cols="12" sm="12" md="6">
                            <v-autocomplete 
                                :search-input.sync="searchMarca"
                                item-text="marca" 
                                item-value="id_marca"
                                v-model="apartado.id_marca" 
                                :items="marcaList" 
                                label="Marca" 
                                :rules="[required]" 
                            >
                            </v-autocomplete>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="apartado.producto" 
                                :rules="[required, maxChars]" 
                                label="Producto" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="apartado.precio" 
                                :rules="[required, maxChars, number]" 
                                label="Precio" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="apartado.dejo" 
                                :rules="[required, maxChars, number]" 
                                label="Dejó" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="apartado.cliente" 
                                :rules="[required, maxChars]" 
                                label="Cliente" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="2">
                           <v-select
                                :items="[
                                    { value: '+52', text: 'MX' },
                                    { value: '+1', text: 'USA' },
                                ]"
                                item-text="text"
                                item-value="value"
                                v-model="apartado.celular_pais"
                                label="Pais"
                            ></v-select>
                        </v-col>  

                        <v-col cols="12" sm="12" md="4">
                            <v-text-field 
                                v-model="apartado.celular" 
                                v-mask="mask"
                                :rules="[required, maxChars, telefono]" 
                                label="Celular" 
                            ></v-text-field>
                        </v-col>   

                        <v-col cols="12" sm="12" md="6">
                            <v-dialog
                                v-model="datepickerDialog"
                                width="290px"
                            >
                                <template v-slot:activator="{ on }">
                                    <v-text-field
                                        :value="formattedDate(apartado.vencimiento)"
                                        :rules="[required]" 
                                        label="Vencimiento"
                                        prepend-icon="event"
                                        readonly
                                        v-on="on"
                                    ></v-text-field>
                                </template>
                                <v-date-picker 
                                    ref="datepicker" 
                                    v-model="apartado.vencimiento" 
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

                        <v-col cols="12" sm="12" md="6">
                            <v-select
                                :items="[
                                    { value: 'apartado', text: 'Apartado' },
                                    { value: 'pedido', text: 'Pedido' },
                                ]"
                                item-text="text"
                                item-value="value"
                                v-model="apartado.tipo"
                                label="Tipo"
                            ></v-select>
                        </v-col> 


                        <v-col cols="12" sm="12" md="6">
                            <v-text-field 
                                v-model="apartado.comentarios" 
                                :rules="[maxCharsLong]" 
                                label="Comentarios" 
                            ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-select
                                :items="[
                                    { value: 'activo', text: 'Activo' },
                                    { value: 'entregado', text: 'Entregado' },
                                    { value: 'desactivado', text: 'Desactivado' },
                                ]"
                                item-text="text"
                                item-value="value"
                                v-model="apartado.status"
                                label="Status"
                            ></v-select>
                        </v-col>

                    </v-row>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="saveApartado()">Guardar</v-btn>
            </v-card-actions>
      	</v-card>
    </v-dialog>

</div>
</template>

<script>
    import { mask } from 'vue-the-mask'

    export default {
        props: ['marcaList'],

        data(){
            return {
                searchMarca         : '',
                dialog        		: false,
		        datepickerDialog   	: false,
		        apartado            : {},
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
            Global.$on('editApartado', (id_apartado) => {
            	this.editApartado(id_apartado);
            });
        },

        methods: {
            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            newApartado : function(){
                this.searchMarca    = '';
	            this.apartado      = { celular_pais : '+52', status : 'activo', tipo : 'apartado', };
	            this.dialog        = true;
	            this.saveUrl       = 'apartados/insertApartado';

                setTimeout(() => { this.$refs.apartadoForm.resetValidation(); }, 1);
	        },

	        editApartado : function(id_apartado){
	            this.saveUrl   = 'apartados/updateApartado';
	            
	            this.$root.block_ui();
	            axios.post('apartados/getApartado', {
	                id_apartado : id_apartado
	            }).then(response => {
	                this.apartado         = response.data;
	                this.dialog        = true;

                    setTimeout(() => { this.$refs.apartadoForm.resetValidation(); }, 1);
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        saveApartado : function(){
	            if (this.$refs.apartadoForm.validate()) {
	                this.$root.block_ui();
	                axios.post(this.saveUrl, {
	                    'apartado' : this.apartado
	                }).then(response => {
	                    this.dialog    = false;
	                    Global.$emit('getData');

	                    this.$root.show_message('success', 'El apartado fue guardado correctamente');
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