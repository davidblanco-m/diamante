<template>
<div>

	<h1>Ventas</h1>

    <br>

    <v-alert :value="true" color="info" icon="info" outlined v-if="corte=='' || corte==null">
        No tienes un corte abierto
    </v-alert>

    <log-cargos></log-cargos>

    <v-row v-show="corte!='' && corte!=null">
        <v-col cols="12" sm="12" md="7">

        <!--
        /* ====================================================================== *
		        CARGOS
		 * ====================================================================== */
		-->

			<v-card>
				<v-container pa-3>

					<v-row>
						<v-col class="grow">
							<v-text-field ref="cbarra" filled hide-details v-model="cbarra" label="Código de Barra" @keyup.enter="addProducto()"></v-text-field>
						</v-col>
						<v-col class="grow shrink text-right">
							<v-btn fab x-sm dark @click="otrasventas()"><v-icon>launch</v-icon></v-btn>
						</v-col>
					</v-row>

				</v-container>
				<v-container pa-3 style="min-height: 300px;" class="grey lighten-4">

					<template v-for="(row, index) in ventaCargoList">
						<v-list>
							<v-list-item>
								<v-list-item-action>
									<v-btn icon @click="removeProducto(row.id_venta_cargo)" class="mr-0 ml-0">
										<v-icon small>cancel</v-icon>
									</v-btn>
								</v-list-item-action>
								<v-list-item-content>
									<v-list-item-title
										@click="getDescuentoList(row.id_venta_cargo, row.marcaDescuentoList)"
										v-bind:class="[row.marcaDescuentoList.length>0 ? 'blue--text' : '']"
										v-bind:style="[row.marcaDescuentoList.length>0 ? {'cursor' : 'pointer'} : {}]"
									>
										{{row.nombre}}
									</v-list-item-title>
									<v-list-item-subtitle>
										{{row.descripcion}}
										<span v-show="row.tipo == 'producto'"> de {{row.marca}}</span>
									</v-list-item-subtitle>
								</v-list-item-content>
								<v-list-item-action>
									<div>
										<v-tooltip top>
					                        <template v-slot:activator="{ on }">
					                            <span v-on="on">
					                                ${{ row.importe | number_format }}
					                            </span>
					                        </template>
					                        <span>${{ row.importe-row.descuento | number_format }}</span>
					                    </v-tooltip>
									</div>
									<small class="red--text" v-show="row.descuento>0">-${{row.descuento | number_format}}</small>
								</v-list-item-action>
							</v-list-item>
						</v-list>
						<v-divider v-if="index + 1 < ventaCargoList.length"></v-divider>
					</template>

				</v-container>
				<v-container py-2 px-0>

					<v-list class="pa-0 ma-0" dense>
						<v-list-item>
							<v-list-item-content class="pa-0">
								<v-list-item-action-text>Sub Total</v-list-item-action-text>
							</v-list-item-content>
							<v-list-item-action class="ma-0">
								${{subtotal}}
							</v-list-item-action>
						</v-list-item>
						<v-list-item pa-0>
							<v-list-item-content class="pa-0">
								<v-list-item-action-text>Descuento</v-list-item-action-text>
							</v-list-item-content>
							<v-list-item-action class="ma-0">
								-${{total_descuento}}
							</v-list-item-action>
						</v-list-item>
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
					<v-row dense>
        				<v-col cols="12" sm="12" md="8">
							<v-text-field
								prepend-icon="attach_money"
								append-icon="save_alt"
								@click:append="totalEfectivo"
								filled
								hide-details
								v-model="efectivo"
								label="Efectivo"
							>
							</v-text-field>

							<div class="text-right mt-1">
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(20);">20</v-btn>
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(50);">50</v-btn>
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(100);">100</v-btn>
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(200);">200</v-btn>
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(300);">300</v-btn>
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(400);">400</v-btn>
								<v-btn small class="ma-0 pa-0" fab text @click="setEfectivo(500);">500</v-btn>
					        </div>
						</v-col>
						<v-col cols="12" sm="12" md="4">
							<v-text-field
								filled
								hide-details
								:value=" (efectivo-total) > 0 ? efectivo-total : 0 "
								label="Cambio"
								disabled
							>
							</v-text-field>
						</v-col>
					</v-row>

					<v-row dense>
        				<v-col cols="12" sm="12" md="8">
							<v-text-field
								prepend-icon="credit_card"
								append-icon="save_alt"
								@click:append="totalTarjeta"
								filled hide-details
								v-model="tarjeta"
								label="Tarjeta"
							>
							</v-text-field>
						</v-col>
						<v-col cols="12" sm="12" md="4">
							<v-text-field
								filled hide-details
								v-model="tarjeta_referencia"
								label="Referencia"
							>
							</v-text-field>
						</v-col>
					</v-row>

					<br>

                    <v-select
                        :items="usuarioList"
                        item-text="name"
                        item-value="id_usuario"
                        label="Atendido por"
                        filled
                        v-model="id_usuario_atencion"
                    ></v-select>

					<v-btn block dark @click="pagar()">Pagar</v-btn>
				</v-container>
        	</v-card>

        </v-col>
    </v-row>

<!--
/* ====================================================================== *
        PAGADO
 * ====================================================================== */
-->

	<v-dialog v-model="dialog" max-width="290">
		<v-card>
			<v-container class="text-center pa-10">
				<v-btn color="purple" fab dark>
          			<v-icon>done</v-icon>
        		</v-btn>
				<br><br>
        		<div class="headline">Pago Exitoso</div>
			</v-container>
			<v-container py-2 px-0>

				<v-list class="pa-0 ma-0" dense>
					<v-list-item>
						<v-list-item-content class="pa-0">
							<v-list-item-action-text class="font-weight-bold">Monto Total</v-list-item-action-text>
						</v-list-item-content>
						<v-list-item-action  class="font-weight-bold ma-0">
							${{dialog_total}}
						</v-list-item-action>
					</v-list-item>
					<v-list-item pa-0>
						<v-list-item-content class="pa-0">
							<v-list-item-action-text>Monto Entregado</v-list-item-action-text>
						</v-list-item-content>
						<v-list-item-action class="ma-0">
							${{dialog_entregado}}
						</v-list-item-action>
					</v-list-item>
					<v-list-item>
						<v-list-item-content class="pa-0">
							<v-list-item-action-text>Cambio</v-list-item-action-text>
						</v-list-item-content>
						<v-list-item-action class="ma-0">
							${{dialog_cambio}}
						</v-list-item-action>
					</v-list-item>
				</v-list>

			</v-container>

			<v-container class="text-center pt-0">
				<v-btn dark color="#25D366" @click="$refs.enviarComprobante.open(dialog_id_venta)">
					<v-icon left>send</v-icon> Enviar comprobante
				</v-btn>
			</v-container>

			<v-card-actions>
				<v-spacer></v-spacer>
				<v-btn text color="primary" @click="cerrarPagoExitoso()">Cerrar</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>

	<enviar-comprobante ref="enviarComprobante" @enviado="cerrarPagoExitoso()"></enviar-comprobante>

<!--
/* ====================================================================== *
        DESCUENTOS
 * ====================================================================== */
-->

	<v-dialog v-model="dialogDescuento" width="600px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Descuentos Actuales</v-card-title>

            <v-container>

				<v-simple-table>
				    <thead>
				      	<tr>
				        	<th class="text-left">Descuento</th>
				        	<th class="text-left">Descripción</th>
				        	<th class="text-left">Acción</th>
				      	</tr>
				    </thead>
				    <tbody>
				      	<tr v-for="item in dialogDescuento_descuentoList" :key="item.name">
				        	<td>
	                        	-{{ item.descuento }}{{ item.tipo_descuento == 'porcentaje' ? '%' : '' }}
	                        </td>
	                        <td>
	                        	{{item.descripcion}}
	                        </td>
	                        <td>
	                        	<v-btn color="info" class="ma-0" small @click="aplicarDescuento(item.descuento, item.tipo_descuento, item.descripcion)">Aplicar</v-btn>
	                        </td>
				      	</tr>
				    </tbody>
				</v-simple-table>

            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialogDescuento = false;">Cerrar</v-btn>
            </v-card-actions>
         </v-card>
    </v-dialog>

<!--
/* ====================================================================== *
        OTRAS VENTAS
 * ====================================================================== */
-->

	<v-dialog v-model="dialogOtrasventas" width="600px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Otras Ventas</v-card-title>

            <v-container>

            	<v-form ref="otrasventasForm">
	            	<v-row>
	            		<v-col cols="12" sm="12" md="8">
							<v-text-field
								filled
								hide-details
								label="Descripción"
								v-model="otrasventas_descripcion"
								:rules="[required]"
								ref="otrasventas_descripcion"
							>
							</v-text-field>
						</v-col>
						<v-col cols="12" sm="12" md="4">
							<v-text-field
								filled
								hide-details
								label="Importe"
								v-model="otrasventas_importe"
								:rules="[required, number]"
							>
							</v-text-field>
						</v-col>
					</v-row>
				</v-form>

            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialogOtrasventas = false;">Cerrar</v-btn>
                <v-btn text @click="agregarOtrasventas()">Agregar</v-btn>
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
                usuarioList             : [],
            	cbarra 					: '',
            	current_id_venta_cargo 	: 1,
                ventaCargoList 			: [],
                subtotal 				: 0,
                total_descuento 		: 0,
                total 					: 0,
                efectivo 				: '',
                tarjeta 				: '',
                tarjeta_referencia 		: '',
                id_usuario_atencion     : null,

                /* Dialog */

                dialog 					: false,
                dialog_total 			: 0,
                dialog_entregado 		: 0,
                dialog_cambio 			: 0,
                dialog_id_venta 		: null,

                /* Dialog Descuento */

                dialogDescuento 				: false,
                dialogDescuento_id_venta_cargo 	: '',
                dialogDescuento_descuentoList 	: [],

                /* Dialog Otras Ventas */

                dialogOtrasventas  		: false,
                otrasventas_descripcion : '',
                otrasventas_importe 	: '',

                /* Form rules */

                required            : v => !!v || 'Este campo es obligatorio',
                number              : v => !!v && ( !isNaN(v-parseFloat(v)) ) || 'Solo puedes ingresar números',
            }
        },

        mounted() {
        	this.getData();
            setTimeout(()=>{ this.$refs.cbarra.focus(); }, 200)
        },

        watch: {
	    	ventaCargoList: {
	    		handler : function () {
	    			this.subtotal 			= 0;
		    		this.total_descuento 	= 0;
		    		this.total 				= 0;
		      		this.ventaCargoList.forEach((row) => {
		      			this.subtotal 			+= parseFloat(row.importe);
		      			this.total_descuento 	+= parseFloat(row.descuento);
		      			this.total 				+= parseFloat(row.importe) - parseFloat(row.descuento);
		      		});
		    	},
		    	deep: true,
	    	}
	    },

        methods: {

        /* ====================================================================== *
		        CARGOS
		 * ====================================================================== */

		 	getData : function(){
		 		this.$root.block_ui();
	            axios.post('ventas/getData').then(response => {
                    this.usuarioList = response.data['usuarioList'];
                    this.usuarioList.unshift({ name : 'Nadie', id_usuario : null  });

	                this.corte = response.data['corte'];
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
	            axios.post('ventas/getCargo', {
	                cbarra 						: this.cbarra,
	                currentProductoStockList 	: this.getCurrentProductoStockList()
	            }).then(response => {

	                if(typeof response.data === 'string'){
	                	this.$root.show_message('error', response.data);
	                	this.cbarra = '';
	                }else{
	                	var new_cargo = response.data;

	                	new_cargo['id_venta_cargo'] = this.current_id_venta_cargo * -1; // this one is not set

		                this.ventaCargoList.unshift(response.data);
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
		 		var efectivo 		= this.efectivo=='' ? 0 : parseFloat(this.efectivo);
		 		var tarjeta 		= this.tarjeta=='' ? 0 : parseFloat(this.tarjeta);
		 		var cambio 			= (efectivo-this.total) > 0 ? efectivo-this.total : 0;

		 		efectivo 			= efectivo - cambio;

		 		if(this.ventaCargoList.length <= 0){
		 			this.$root.show_message('error', 'Debes agregar cargos antes de hacer una venta');
		 			return;
		 		}

		 		if(efectivo+tarjeta < this.total){
		 			this.$root.show_message('error', 'Debes agregar una forma de pago que cubra el total');
		 			return;
		 		}

		 		if(efectivo > 0 && tarjeta > 0){
		 			this.$root.show_message('error', 'Solo puedes pagar con una forma de pago, no puedes mezclar tarjeta con efectivo');
		 			return;
		 		}

		 		if(efectivo+tarjeta > this.total){
		 			this.$root.show_message('error', 'No puedes pagar mas del total');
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
                    'id_usuario_atencion'   : this.id_usuario_atencion,
                }).then(response => {
                	if(response.data && response.data.id_venta){ // no errors
                    	this.pagado(response.data.id_venta);
	                }else{ // errors found :(
	                	this.$root.show_message('error', response.data);
	                }
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
		 	},

		 	pagado : function(id_venta){

		 		/* dialog vars */

		 		this.dialog_id_venta 		= id_venta;
		 		this.dialog_total 			= this.total;
                this.dialog_entregado 		= this.efectivo + this.tarjeta;
                this.dialog_cambio 			= (this.efectivo-this.total) > 0 ? this.efectivo-this.total : 0;

                /* reset vars */

                this.ventaCargoList 	= [];
                this.total 				= 0;
                this.efectivo 			= '';
                this.tarjeta 			= '';
                this.tarjeta_referencia = '';
                this.id_usuario_atencion = null;

                /* show dialog */

		 		this.dialog 			= true;
		 	},

		 	cerrarPagoExitoso : function(){
		 		this.dialog 	= false;

		 		setTimeout(()=>{ this.$refs.cbarra.focus(); }, 200)
		 	},

		/* ====================================================================== *
		        DESCUENTO
		 * ====================================================================== */

		 	getDescuentoList : function(id_venta_cargo, marcaDescuentoList){
		 		if(marcaDescuentoList.length > 0){
		 			this.dialogDescuento 					= true;
		 			this.dialogDescuento_descuentoList 		= marcaDescuentoList;
		 			this.dialogDescuento_id_venta_cargo 	= id_venta_cargo;
		 		}
		 	},

		 	aplicarDescuento : function(descuento, tipo_descuento, descripcion){
		 		var item = this.ventaCargoList.filter(obj => obj.id_venta_cargo+'' === this.dialogDescuento_id_venta_cargo+'')[0];

		 		if(item !== undefined){
		 			if(tipo_descuento == 'porcentaje'){
		 				item.descuento = Math.round( (parseFloat(item.importe) * parseFloat(descuento))/100 );
		 			}else{
		 				item.descuento = descuento;
		 			}

		 			if(item.descuento < 0){
		 				item.descuento = 0;
		 			}

		 			item.descripcion_descuento = descripcion;
		 		}

		 		this.$forceUpdate();

		 		this.dialogDescuento = false;
		 	},

		/* ====================================================================== *
		        OTRAS VENTAS
		 * ====================================================================== */

		 	otrasventas : function(){
		 		setTimeout(() => { this.$refs.otrasventasForm.resetValidation(); }, 1);
		 		setTimeout(()=>{ this.$refs.otrasventas_descripcion.focus(); }, 200)

		 		this.dialogOtrasventas 			= true;
		 		this.otrasventas_descripcion 	= '';
                this.otrasventas_importe 		= '';
		 	},

		 	agregarOtrasventas : function(){
			 	if (this.$refs.otrasventasForm.validate()) {

			 		var new_cargo = {
			 			id_venta_cargo 		: this.current_id_venta_cargo * -1, // this one is not set
		            	id_producto_stock  	: 0,
		                id_log_cargo       	: null,
		                marca              	: null,
		                id_producto        	: null,
		                cbarra             	: null,
		                tipo 				: 'otras ventas',
		                nombre             	: this.otrasventas_descripcion,
		                descripcion        	: 'Otras Ventas',
		                cantidad           	: 1,
		                importe            	: this.otrasventas_importe,
		                descuento          	: 0,
		                naturaleza         	: 'C',
		                marcaDescuentoList 	: [],
			 		};

	                this.ventaCargoList.unshift(new_cargo);
	                this.current_id_venta_cargo++;

	                this.dialogOtrasventas 			= false;
	            }
		 	},

        }
    }
</script>
