<template>
<div>

	<v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Descuentos</v-card-title>

            <v-container grid-list-xl class="pa-6">
                <v-row>
                    <v-col cols="12" sm="12" md="6">
						
						<v-card class="pa-4">
							<v-container>
			                    <v-row dense>
			                    	<v-col cols="12" sm="12">
			                            <v-text-field ref="descripcion" v-model="descripcion"  label="Descripcion"></v-text-field>
			                        </v-col>

			                        <v-col cols="12" sm="12">
			                            <v-text-field v-model="descuento"  label="Descuento"></v-text-field>
			                        </v-col>

			                        <v-col cols="12" sm="12">
			                            <v-select 
				                            v-model="tipo_descuento" 
				                            :items="[{value: 'porcentaje', text: 'Porcentaje'}, {value: 'cantidad', text: 'Cantidad'}]" 
				                            item-text="text" 
				                            item-value="value" 
				                            label="Tipo de Descuento"
				                            :rules="[required]"
				                        >
				                        </v-select>
			                        </v-col>

			                        <v-col cols="12" sm="12">
			                        	<v-btn dark class="ma-0" @click="newDescuento()">Agregar</v-btn>
			                        </v-col>
			                    </v-row>
				        	</v-container>
				        </v-card>

			        </v-col>
			        <v-col cols="12" sm="12" md="6">
						
						<div class="subtitle-2 mb-3">Descuentos Actuales</div>

						<v-card class="pa-0">
							<v-simple-table>
								<tbody>
							      	<tr v-show="marcaDescuentoList.length == 0">
							      		<td colspan="3" class="text-center">No se encontraron registros</td>
							      	</tr>
							      	<tr v-for="item in marcaDescuentoList" :key="item.name">
							        	<td>
				                        	-{{ item.descuento }}{{ item.tipo_descuento == 'porcentaje' ? '%' : '' }}
				                        </td>
				                        <td>
				                        	{{item.descripcion}}
				                        </td>
				                        <td class="text-xs-right">
				                        	<v-btn icon @click="deleteDescuento(item.id_marca_descuento)" class="mr-0 ml-0">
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
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="saveMarcaDescuentoList()">Guardar</v-btn>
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
		        current_id_marca       		: '',
		        descripcion 				: '',
		        descuento           		: '',
		        tipo_descuento 				: 'porcentaje',
		        marcaDescuentoList       	: [],
		        id_marca_descuento 			: 0,

		        /* Form Rules */

		        required            		: v => !!v || 'Este campo es obligatorio',
            }
        },

        mounted() {
            Global.$on('editDescuento', (id_marca) => {
            	this.editDescuento(id_marca);
            });
        },

        methods: {
	        editDescuento : function(id_marca){
	            this.current_id_marca  		= id_marca;

	            this.$root.block_ui();
	            axios.post('marcas/getMarcaDescuentoList', {
	                id_marca : id_marca
	            }).then(response => {
	                
	                this.descripcion 			= '';
	                this.descuento      		= '';
		            this.tipo_descuento 		= 'porcentaje'
		            this.dialog        			= true;
		            this.marcaDescuentoList 	= response.data;

		            setTimeout(()=>{ this.$refs.descripcion.focus(); }, 200);

	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	        newDescuento : function(){
	        	if (this.descuento != '') {
		        	this.marcaDescuentoList.push({
		        		'id_marca_descuento' 	: (++this.id_marca_descuento * -1),
		        		'descripcion' 			: this.descripcion,
		        		'descuento' 			: this.descuento,
		        		'tipo_descuento' 		: this.tipo_descuento,
		        	});

		        	this.descripcion 		= '';
		        	this.descuento 			= '';
		        	this.tipo_descuento 	= 'porcentaje';

		        	this.$refs.marcaDescuentoForm.resetValidation();
		        }else{
		        	alert('Debes escribir un descuento');
		        }
	        },

	        deleteDescuento : function(id_marca_descuento){
	        	this.marcaDescuentoList = this.marcaDescuentoList.filter(obj => obj.id_marca_descuento+'' != id_marca_descuento+'');
	        },

	        saveMarcaDescuentoList : function(id_producto){
	            this.$root.block_ui();
	            axios.post('marcas/saveMarcaDescuentoList', {
	                'id_marca'       		: this.current_id_marca,
	                'marcaDescuentoList' 	: this.marcaDescuentoList
	            }).then(response => {
	            	if(response.data == ''){ // no errors
	                	this.dialog        = false;
	                	Global.$emit('getMarcaList');
	                	this.$root.show_message('success', 'Los descuentos fueron guardados correctamente');
	                }else{ // errors found :(
	                	this.$root.show_message('error', response.data);
	                }
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	    },
    }
</script>