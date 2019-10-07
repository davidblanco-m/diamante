<template>
<div>

	<v-btn fab bottom right dark fixed @click.stop="getPagoList()">
        <v-icon>add</v-icon>
    </v-btn>

	<v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Fechas de Pago</v-card-title>

            <v-container grid-list-xl class="pa-6">
                <v-row>
                    <v-col cols="12" sm="12" md="6">
						
						<v-card class="pa-4">
							<v-container>
			                    <v-row dense>
			                    	<v-col cols="12" sm="12">
			                            <v-text-field ref="descripcion" v-model="pago.descripcion"  label="Descripcion"></v-text-field>
			                        </v-col>

			                        <v-col cols="12" sm="12">
				                        <v-dialog
						                    v-model="fecha_inicial_dialog"
						                    full-width
						                    width="290px"
						                >
						                    <template v-slot:activator="{ on }">
						                        <v-text-field
						                            :value="formattedDate(pago.fecha_inicial)"
						                            label="Fecha Inicial"
						                            prepend-icon="event"
						                            readonly
						                            v-on="on"
						                        ></v-text-field>
						                    </template>
						                    <v-date-picker v-model="pago.fecha_inicial" @input="fecha_inicial_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
						                </v-dialog>
						            </v-col>

						            <v-col cols="12" sm="12">
				                        <v-dialog
						                    v-model="fecha_final_dialog"
						                    full-width
						                    width="290px"
						                >
						                    <template v-slot:activator="{ on }">
						                        <v-text-field
						                            :value="formattedDate(pago.fecha_final)"
						                            label="Fecha Final"
						                            prepend-icon="event"
						                            readonly
						                            v-on="on"
						                        ></v-text-field>
						                    </template>
						                    <v-date-picker v-model="pago.fecha_final" @input="fecha_final_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
						                </v-dialog>
						            </v-col>


			                        <v-col cols="12" sm="12">
			                        	<v-btn dark class="ma-0" @click="insertPago()">Guardar</v-btn>
			                        </v-col>
			                    </v-row>
				        	</v-container>
				        </v-card>

			        </v-col>
			        <v-col cols="12" sm="12" md="6">
						
						<div class="subtitle-2 mb-3">Últimass 10 fechas de pago</div>

						<v-card class="pa-0">
							<v-simple-table>
								<tbody>
							      	<tr v-show="pagoList.length == 0">
							      		<td colspan="3" class="text-center">No se encontraron registros</td>
							      	</tr>
							      	<tr v-for="item in pagoList" :key="item.name">
				                        <td>
				                        	{{item.descripcion}}
				                        	<small style="display: block;">{{item.fecha_inicial}} a {{item.fecha_final}}</small>
				                        </td>
				                        <td class="text-xs-right">
				                        	<v-btn icon @click="deletePago(item.id_pago)" class="mr-0 ml-0">
						                        <v-icon small>delete</v-icon>
						                    </v-btn>
				                        </td>
							      	</tr>
							    </tbody>
							</v-simple-table>
						</v-card>

			        </v-col>
			    </v-row>
			</v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">cerrar</v-btn>
            </v-card-actions>
         </v-card>
    </v-dialog>  

</div>
</template>

<script>
    export default {
        data(){
            return {
            	dialog     					: false,
            	fecha_inicial_dialog 		: false,
            	fecha_final_dialog 			: false,
		        
		        pagoList 					: [],
            	pago 						: '',

		        /* Form Rules */

		        required            		: v => !!v || 'Este campo es obligatorio',
            }
        },

        mounted() {
            
        },

        methods: {
        	formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

	        getPagoList : function(id_marca){
	            this.$root.block_ui();
	            axios.post('pagos/getPagoList').then(response => {

	            	this.pagoList 		= response.data;
	               	this.pago  			= { 
           									descripcion 	: '', 
           									fecha_inicial 	: '',
           									fecha_final 	: '',
           								};
		            this.dialog        	= true;

		            setTimeout(()=>{ this.$refs.descripcion.focus(); }, 200);

	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        deletePago : function(id_pago){
	            if(confirm("¿Estás seguro?")){
	                this.$root.block_ui();
	                axios.post('pagos/deletePago', {
	                    id_pago : id_pago
	                }).then(response => {
	                    this.pagoList       = response.data;
	        			this.pago  			= { 
	           									descripcion 	: '', 
	           									fecha_inicial 	: '',
	           									fecha_final 	: '',
	           								};
	                    
	                    Global.$emit('getData');
	                    this.$root.show_message('success', 'La fecha de pago fue eliminada correctamente');
	                }).catch(error => {
	                    this.$root.show_message('error', 'Oops! Algo salió mal');
	                }).then(() => {
	                    this.$root.unblock_ui();
	                });
	            }
	        },

	        insertPago : function(){
	            this.$root.block_ui();
	            axios.post('pagos/insertPago', {
	                'pago'       : this.pago,
	            }).then(response => {
	            	
                	this.pagoList       = response.data;
        			this.pago  			= { 
           									descripcion 	: '', 
           									fecha_inicial 	: '',
           									fecha_final 	: '',
           								};

           			Global.$emit('getData');
                	this.$root.show_message('success', 'La nueva fecha de pago fue guardada correctamente');

	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	    },
    }
</script>