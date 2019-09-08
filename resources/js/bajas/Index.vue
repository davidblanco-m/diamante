<template>
<div>

	<h1>Bajas</h1>

    <br>

	<v-container grid-list-xl pa-0>
	    <v-row>
            <v-col cols="12" sm="12" md="7">

	        <!--
	        /* ====================================================================== *
			        PRODUCTOS
			 * ====================================================================== */
			-->
	            
				<v-card>
					<v-container pa-3>

						<v-text-field ref="cbarra" filled hide-details v-model="cbarra" label="Código de Barra" @keyup.enter="addProducto()"></v-text-field>

					</v-container>
					<v-container pa-3 style="min-height: 300px;" class="grey lighten-4">

						
						<template v-for="(row, index) in productoStockList">	
							<v-list>
								<v-list-item>
									<v-list-item-action>
										<v-btn icon @click="removeProducto(row.id_producto_stock)" class="mr-0 ml-0">
											<v-icon small>cancel</v-icon>
										</v-btn>
									</v-list-item-action>
									<v-list-item-content>
										<v-list-item-title>
											{{row.producto.nombre}}
										</v-list-item-title>
										<v-list-item-subtitle>
											{{row.producto.descripcion}}<span class="marca_producto"> de {{row.producto.marca.marca}}</span>
										</v-list-item-subtitle>
									</v-list-item-content>
									<v-list-item-action>
										<div>
											<span>${{ row.producto.precio | number_format }}</span>
										</div>
									</v-list-item-action>
								</v-list-item>
							</v-list>
							<v-divider v-if="index + 1 < productoStockList.length"></v-divider>
						</template>

					</v-container>
					<v-container py-2 px-0>

						<v-list class="pa-0 ma-0" dense>
							<v-list-item>
								<v-list-item-content class="pa-0">
									<v-list-item-action-text class="font-weight-bold">TOTAL</v-list-item-action-text>
								</v-list-item-content>
								<v-list-item-action class="font-weight-bold ma-0">
									${{total}}
								</v-list-item-action>
							</v-list-item>
						</v-list>

					</v-container>
				</v-card>

	        </v-col>
	        <v-col cols="12" sm="12" md="5">

	        <!--
	        /* ====================================================================== *
			        BAJA
			 * ====================================================================== */
			-->

	        	<v-card>
	        		<v-toolbar dark>
						<v-toolbar-title>BAJA</v-toolbar-title>

						<v-spacer></v-spacer>

						<v-toolbar-title>${{total}}</v-toolbar-title>
					</v-toolbar>

					<v-container>
						<v-text-field 
							filled 
							hide-details 
							v-model="motivo" 
							label="Motivo"
						>
						</v-text-field>

						<br>

						<v-btn block color="red" dark @click="baja()">Dar de baja</v-btn>
					</v-container>
	        	</v-card>

	        </v-col>
	    </v-row>
	</v-container>

<!--
/* ====================================================================== *
        BAJA EXITOSA
 * ====================================================================== */
-->

	<v-dialog v-model="dialog" max-width="290">		
		<v-card>
			<v-container class="text-center pa-10">
				<v-btn color="purple" fab dark>
          			<v-icon>done</v-icon>
        		</v-btn>
				<br><br>
        		<div class="headline">Baja Exitosa</div>
			</v-container>			

			<v-card-actions>
				<v-spacer></v-spacer>
				<v-btn text color="primary" @click="cerrarBajaExitosa()">Cerrar</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
            	cbarra 					: '',
                productoStockList 		: [],
                total 					: 0,
                motivo 					: '',

                /* Dialog */

                dialog 					: false,
                dialog_total 			: 0,
            }
        },

        mounted() {
            setTimeout(()=>{ this.$refs.cbarra.focus(); }, 200)
        },

        watch: {
	    	productoStockList: 	{
	    		handler : function () {
		    		this.total 					= 0;
		      		this.productoStockList.forEach((row) => {
		      			this.total 				+= parseFloat(row.producto.precio);
		      		});
		    	},
		    	deep: true,
	    	}
	    },

        methods: {

        /* ====================================================================== *
		        PRODUCTOS
		 * ====================================================================== */

		 	removeProducto : function(id_producto_stock){
		 		this.productoStockList =	 this.productoStockList.filter((obj) => { return obj.id_producto_stock+"" != id_producto_stock+""; });
		 	},

        	addProducto : function(){
        		this.$root.block_ui();
	            axios.post('bajas/getProductoStock', {
	                cbarra 						: this.cbarra,
	                currentProductoStockList 	: this.getCurrentProductoStockList()
	            }).then(response => {

	                if(typeof response.data === 'string'){
	                	this.$root.show_message('error', response.data);
	                	this.cbarra = '';
	                }else{
		                this.productoStockList.unshift(response.data);
		                this.cbarra = '';
	                }
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
        	},

        	getCurrentProductoStockList : function(){
        		var output = [];

        		this.productoStockList.forEach((row) => {
        			output.push(row.id_producto_stock);
        		});

        		return output;
        	},

		 /* ====================================================================== *
		        DAR DE BAJA
		 * ====================================================================== */	

		 	baja : function(){

		 		if(this.motivo == ''){
		 			this.$root.show_message('error', 'Debes escribir un motivo de la baja');
		 			return;
		 		}

		 		if(this.productoStockList.length <= 0){
		 			this.$root.show_message('error', 'Debes agregar cargos antes de dar de baja');
		 			return;
		 		}

		 		this.$root.block_ui();
                axios.post('bajas/baja', {
                    'productoStockList' 	: this.productoStockList,
                    'motivo' 				: this.motivo,
                }).then(response => {
                	if(response.data == ''){ // no errors
                    	this.bajaCompletada();
	                }else{ // errors found :(
	                	this.$root.show_message('error', response.data);
	                }
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
		 	},

		 	bajaCompletada : function(){

		 		/* dialog vars */

		 		this.dialog_total 			= this.total;

                /* reset vars */

                this.productoStockList 	= [];
                this.total 				= 0;
                this.motivo 			= '';

                /* show dialog */

		 		this.dialog 			= true;
		 	},

		 	cerrarBajaExitosa : function(){
		 		this.dialog 			= false;

		 		setTimeout(()=>{ this.$refs.cbarra.focus(); }, 200)
		 	},


        }
    }
</script>     
