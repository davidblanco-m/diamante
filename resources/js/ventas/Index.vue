<template>
<div>

	<h1>Ventas</h1>

    <br>

    <v-alert :value="true" color="info" icon="info" outline v-if="corte=='' || corte==null">
        No tienes un corte abierto
    </v-alert>

	<v-container fluid grid-list-xl pa-0 v-show="corte!='' && corte!=null">
	    <v-layout row wrap>
	        <v-flex xs12 sm7>

	        <!--
	        /* ====================================================================== *
			        CARGOS
			 * ====================================================================== */
			-->
	            
				<v-card>
					<v-container pa-3>

						<v-text-field ref="cbarra" box hide-details v-model="cbarra" label="Código de Barra" @keyup.enter="addProducto()"></v-text-field>

					</v-container>
					<v-container pa-3 style="min-height: 300px;" class="grey lighten-4">

						
						<template v-for="(row, index) in ventaCargoList">
							<v-list>
								<v-list-tile avatar >
									<v-list-tile-content>
										<v-list-tile-title>
											<v-icon 
												small 
												@click="removeProducto(row.id_venta_cargo)" 
												style="position:relative;top:-1px;"
											>cancel</v-icon>
											{{row.nombre}}
										</v-list-tile-title>
										<v-list-tile-sub-title>
											{{row.descripcion}}
										</v-list-tile-sub-title>
									</v-list-tile-content>
									<v-list-tile-action>
										${{row.importe}}
									</v-list-tile-action>
								</v-list-tile>
							</v-list>
							<v-divider v-if="index + 1 < ventaCargoList.length"></v-divider>
						</template>

					</v-container>
					<v-container py-2 px-0>

						<v-list class="pa-0 ma-0 totals">
							<v-list-tile>
								<v-list-tile-content>
									<v-list-tile-action-text>Sub Total</v-list-tile-action-text>
								</v-list-tile-content>
								<v-list-tile-action>
									${{total}}
								</v-list-tile-action>
							</v-list-tile>
							<v-list-tile pa-0>
								<v-list-tile-content>
									<v-list-tile-action-text>Descuento</v-list-tile-action-text>
								</v-list-tile-content>
								<v-list-tile-action>
									$0
								</v-list-tile-action>
							</v-list-tile>
							<v-list-tile>
								<v-list-tile-content>
									<v-list-tile-action-text class="font-weight-bold">TOTAL</v-list-tile-action-text>
								</v-list-tile-content>
								<v-list-tile-action class="font-weight-bold">
									${{total}}
								</v-list-tile-action>
							</v-list-tile>
						</v-list>

					</v-container>
				</v-card>

	        </v-flex>
	        <v-flex xs12 sm5>

	        <!--
	        /* ====================================================================== *
			        ABONOS
			 * ====================================================================== */
			-->

	        	<v-card>
	        		<v-toolbar dark>
						<v-toolbar-title>COBRAR</v-toolbar-title>

						<v-spacer></v-spacer>

						<v-toolbar-title>${{total}}</v-toolbar-title>
					</v-toolbar>

					<v-container>
						<v-layout row wrap>
	        				<v-flex xs12 sm8>
								<v-text-field 
									prepend-icon="attach_money" 
									append-icon="save_alt"
									@click:append="totalEfectivo"
									box 
									hide-details 
									v-model="efectivo" 
									label="Efectivo"
								>
								</v-text-field>
								
								<div class="text-xs-right mt-1">
									<v-btn small class="ma-0 pa-0" fab :flat="true" @click="setEfectivo(20);">20</v-btn>
									<v-btn small class="ma-0 pa-0" fab :flat="true" @click="setEfectivo(50);">50</v-btn>
									<v-btn small class="ma-0 pa-0" fab :flat="true" @click="setEfectivo(100);">100</v-btn>
									<v-btn small class="ma-0 pa-0" fab :flat="true" @click="setEfectivo(200);">200</v-btn>
									<v-btn small class="ma-0 pa-0" fab :flat="true" @click="setEfectivo(500);">500</v-btn>
						        </div>
							</v-flex>
							<v-flex xs12 sm4>
								<v-text-field 
									box 
									hide-details 
									:value=" (efectivo-total) > 0 ? efectivo-total : 0 " 
									label="Cambio" 
									disabled
								>
								</v-text-field>
							</v-flex>
						</v-layout>

						<v-layout row wrap>
	        				<v-flex xs12 sm8>
								<v-text-field 
									prepend-icon="credit_card" 
									append-icon="save_alt"
									@click:append="totalTarjeta"
									box hide-details 
									v-model="tarjeta" 
									label="Tarjeta"
								>
								</v-text-field>
							</v-flex>
							<v-flex xs12 sm4>
								<v-text-field 
									box hide-details 
									v-model="tarjeta_referencia" 
									label="Referencia"
								>
								</v-text-field>
							</v-flex>
						</v-layout>

						<br>

						<v-btn block dark @click="pagar()">Pagar</v-btn>
					</v-container>
	        	</v-card>

	        </v-flex>
	    </v-layout>
	</v-container>

	<!--
    /* ====================================================================== *
	        PAGADO
	 * ====================================================================== */
	-->

	<v-dialog v-model="dialog" max-width="290">		
		<v-card>
			<v-container class="text-xs-center">
				<v-btn color="purple" fab dark>
          			<v-icon>done</v-icon>
        		</v-btn>
				<br><br>
        		<div class="headline">Pago Exitoso</div>
			</v-container>			
			<v-container py-2 px-0>

				<v-list class="pa-0 ma-0 totals">
					<v-list-tile>
						<v-list-tile-content>
							<v-list-tile-action-text class="font-weight-bold">Monto Total</v-list-tile-action-text>
						</v-list-tile-content>
						<v-list-tile-action  class="font-weight-bold">
							${{dialog_total}}
						</v-list-tile-action>
					</v-list-tile>
					<v-list-tile pa-0>
						<v-list-tile-content>
							<v-list-tile-action-text>Monto Entregado</v-list-tile-action-text>
						</v-list-tile-content>
						<v-list-tile-action>
							${{dialog_entregado}}
						</v-list-tile-action>
					</v-list-tile>
					<v-list-tile>
						<v-list-tile-content>
							<v-list-tile-action-text>Cambio</v-list-tile-action-text>
						</v-list-tile-content>
						<v-list-tile-action>
							${{dialog_cambio}}
						</v-list-tile-action>
					</v-list-tile>
				</v-list>

			</v-container>

			<v-card-actions>
				<v-spacer></v-spacer>
				<v-btn flat color="primary" @click="dialog = false">Cerrar</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
            	corte 					: '',
            	cbarra 					: '',
            	current_id_venta_cargo 	: 1,
                ventaCargoList 			: [],
                total 					: 0,
                efectivo 				: '',
                tarjeta 				: '',
                tarjeta_referencia 		: '',

                /* Dialog */

                dialog 					: false,
                dialog_total 			: 0,
                dialog_entregado 		: 0,
                dialog_cambio 			: 0,
            }
        },

        mounted() {
        	this.getCorte();
            setTimeout(()=>{ $(this.$refs.cbarra.$el).find('input').focus(); }, 200)
        },

        watch: {
	    	ventaCargoList: function () {
	    		this.total = 0;
	      		this.ventaCargoList.forEach((row) => {
	      			this.total += parseFloat(row.importe);
	      		});
	    	},
	    },

        methods: {

        /* ====================================================================== *
		        CARGOS
		 * ====================================================================== */

		 	getCorte : function(){
		 		this.$root.block_ui();
	            axios.post('ventas/getCorte').then(response => {
	                this.corte = response.data;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
		 	},

		 	removeProducto : function(id_venta_cargo){
		 		this.ventaCargoList = this.ventaCargoList.filter((obj) => { return obj.id_venta_cargo+"" != id_venta_cargo+""; });
		 	},

        	addProducto : function(){
        		this.$root.block_ui();
	            axios.post('ventas/getProductoStock', {
	                cbarra 						: this.cbarra,
	                currentProductoStockList 	: this.getCurrentProductoStockList()
	            }).then(response => {
	                var producto_stock 	= response.data;

	                if(typeof producto_stock === 'string'){
	                	this.$root.show_message('error', producto_stock);
	                	this.cbarra = '';
	                }else{
	                	var new_cargo 	= {
		                	'id_producto_stock' : producto_stock.id_producto_stock,
		                	'id_venta_cargo' 	: this.current_id_venta_cargo * -1,
		                	'id_producto' 		: producto_stock.id_producto,
		                	'cbarra' 			: producto_stock.cbarra,
		                	'imagen_url'		: producto_stock.producto.imagen_url,
		                	'nombre' 			: producto_stock.producto.nombre,
		                	'descripcion' 		: producto_stock.producto.descripcion,
		                	'cantidad' 			: 1,
		                	'importe' 			: producto_stock.producto.precio,
		                	'naturaleza' 		: 'C'
		                };

		                this.ventaCargoList.push(new_cargo);
		                this.current_id_venta_cargo++;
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

        		this.ventaCargoList.forEach((row) => {
        			output.push(row.id_producto_stock);
        		});

        		return output;
        	},

        /* ====================================================================== *
		        ABONOS
		 * ====================================================================== */	

		 	setEfectivo : function(importe){
		 		this.efectivo = importe;
		 	},

		 	totalEfectivo : function(){
		 		this.efectivo = (this.total-this.tarjeta) > 0 ? this.total-this.tarjeta : '';
		 	},

		 	totalTarjeta : function(){
		 		this.tarjeta = (this.total-this.efectivo) > 0 ? this.total-this.efectivo : '';
		 	},

		 /* ====================================================================== *
		        PAGAR
		 * ====================================================================== */	

		 	pagar : function(){

		 		var ventaAbonoList 	= [];
		 		var cambio 			= (this.efectivo-this.total) > 0 ? this.efectivo-this.total : 0;
		 		var efectivo 		= this.efectivo - cambio;
		 		var tarjeta 		= this.tarjeta;

		 		if(this.ventaCargoList.length <= 0){
		 			this.$root.show_message('error', 'Debes agregar cargos antes de hacer una venta');
		 			return;
		 		}
		 		if(efectivo+tarjeta > this.total){
		 			this.$root.show_message('error', 'No puedes pagar mas del total (Efectivo - Cambio + Tarjeta es mas que el total a pagar)');
		 			return;
		 		}
		 		if(efectivo+tarjeta < this.total){
		 			this.$root.show_message('error', 'Debes agregar al menos una forma de pago');
		 			return;	
		 		}

		 		if(efectivo!='' && efectivo > 0){
		 			var new_abono = {
		 				'descripcion' 	: 'Cambio: $'+cambio,
		 				'tipo' 			: 'efectivo',
		 				'importe' 		: efectivo,
		 				'naturaleza' 	: 'A',
		 			}

		 			ventaAbonoList.push(new_abono);
		 		}

		 		if(tarjeta!='' && tarjeta > 0){
		 			var new_abono = {
		 				'descripcion' 	: this.tarjeta_referencia,
		 				'tipo' 			: 'tarjeta',
		 				'importe' 		: tarjeta,
		 				'naturaleza' 	: 'A',
		 			}

		 			ventaAbonoList.push(new_abono);
		 		}

		 		this.$root.block_ui();
                axios.post('ventas/saveVenta', {
                    'ventaCargoList' 		: this.ventaCargoList,
                    'ventaAbonoList' 		: ventaAbonoList,
                }).then(response => {
                	if(response.data == ''){ // no errors
	                	Global.$emit('getProductoList');
                    	this.pagado();
	                }else{ // errors found :(
	                	this.$root.show_message('error', response.data);
	                }
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
		 	},

		 	pagado : function(){

		 		/* dialog vars */

		 		this.dialog_total 			= this.total;
                this.dialog_entregado 		= this.efectivo + this.tarjeta;
                this.dialog_cambio 			= (this.efectivo-this.total) > 0 ? this.efectivo-this.total : 0;

                /* reset vars */

                this.ventaCargoList 	= [];
                this.total 				= 0;
                this.efectivo 			= '';
                this.tarjeta 			= '';
                this.tarjeta_referencia = '';

                /* show dialog */

		 		this.dialog 			= true;
		 	},

        }
    }
</script>     

<style>
	.totals .v-list__tile{
		height: 30px !important;
		font-size: 12px;
	}
</style>