<template>
<div>

	<div class="text-right">
        <br>
        <v-btn @click.stop="dialog = true; abrirConteo();" color="info" small text-right>
            Contar dinero
        </v-btn>
    </div>
	
	<v-dialog v-model="dialog" width="840px" persistent>
	    <v-card>
	        <v-card-title class="grey lighten-4 py-4 title">Contar dinero</v-card-title>
	        
	        <v-container grid-list-xl class="pa-6">
		        <v-row>
	            	<v-col cols="12" sm="12" md="5">

			             <v-simple-table>
			                <thead>
			                    <tr>
			                        <th class="text-right">Denominación</th>
			                        <th class="text-left">Cantidad</th>
			                        <th class="text-right">Total</th>
			                    </tr>
			                </thead>
			                <tbody>
			                    <tr v-for="item in denominaciones" :key="item.importe">
			                        <td class="text-right">{{item.importe}}</td>
			                        <td width="120px">
			                        	<v-text-field 
			                        		v-model="item.conteo" 
			                        		type="number"  
			                        		dense 
			                        		outlined 
			                        		hide-details
			                        		@focus="$event.target.select()"
			                        	></v-text-field>
			                        </td>
			                        <td class="text-right">${{ item.importe*item.conteo }}</td>
			                    </tr>
			                    <tr>
			                        <td colspan="2">
			                            <strong>TOTAL</strong>
			                        </td>
			                        <td class="text-right">${{total}}</td>
			                    </tr>
			                </tbody>
	            		</v-simple-table>

	            	</v-col>
	            	<v-col cols="12" sm="12" md="7" class="text-center">

	            		<div class="overline">Dinero Inicial</div>
	        			<div class="headline">{{dinero_inicial | number_format}}</div>

	        			<br>

	        			<div class="overline">Venta en Efectivo</div>
	        			<div class="headline">{{efectivo | number_format}}</div>

	        			<br>

	        			<div class="overline">Efectivo Total</div>
	        			<div class="headline">{{efectivo+dinero_inicial | number_format}}</div>

	        			<br><br>
	        			<v-divider></v-divider>
	        			<br><br>

	        			<div class="overline">Dinero extra</div>
	        			<div>
		        			<v-text-field 
		        				@focus="$event.target.select()"
		        				style="width: 120px;display: inline-block;"
		        				type="number" 
		        				v-model="extra" 
		        				dense outlined hide-details
		        			></v-text-field>
		        		</div>

	        			<br>

	        			<div class="overline">Diferencia</div>
	        			<div class="headline" v-bind:class="[diferencia>=0 ? 'green--text' : 'red--text']">
	        				{{ diferencia | number_format}}
	        			</div>

	            	</v-col>
	            </v-row>
	        </v-container>

	        <v-card-actions>
	            <v-spacer></v-spacer>
	            <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
	        </v-card-actions>
	  	</v-card>
	</v-dialog>

</div>
</template>

<script>
    export default {
    	props: ['dinero'],

        data(){
            return {
                dialog    		: false,
                total 			: 0,
                efectivo 		: 0,
                dinero_inicial 	: 0,
                extra 			: 0,
                diferencia 		: 0,
                denominaciones 	: [], 
            }
        },

        watch: {
	    	denominaciones: {
	    		handler : function () {
	    			this.total 			= 0;
		      		this.denominaciones.forEach((row) => {
		      			this.total 		+= (parseFloat(row.importe) * parseFloat( row.conteo!='' ? row.conteo : 0 ));
		      		});

		      		this.updateDiferencia();
		    	},
		    	deep: true,
	    	},

	    	extra: {
	    		handler : function(){
	    			this.updateDiferencia();
	    		},
	    		deep: true,
	    	}
	    },

        mounted() {
        },

        methods: {

        	updateDiferencia : function(){
        		var total 			= this.total != '' ? parseFloat(this.total) : 0;
        		var dinero_inicial 	= this.dinero_inicial != '' ? parseFloat(this.dinero_inicial) : 0;
        		var efectivo 		= this.efectivo != '' ? parseFloat(this.efectivo) : 0;
        		var extra 			= this.extra != '' ? parseFloat(this.extra) : 0;

        		this.diferencia 	= (total+extra) - ( dinero_inicial+efectivo );
        	},

	        abrirConteo : function(){

	        	// Reiniciar cantidad extra
	        	this.extra = 0;

	        	// Reinciar denominaciones y conteo
	        	this.denominaciones = [{importe:500, conteo:''}, {importe:200, conteo:''}, {importe:100, conteo:''}, {importe:50, conteo:''}, {importe:20, conteo:''}, {importe:10, conteo:''}, {importe:5, conteo:''}, {importe:2, conteo:''}, {importe:1, conteo:''}, {importe:.5, conteo:''} ];

	        	// Traer venta en efectivo y dinero inicial
                this.dinero.forEach((row) => {
                	if(row.tipo == 'dinero inicial'){
                		this.dinero_inicial = row.importe;
                	}

                	if(row.tipo == 'efectivo'){
                		this.efectivo = row.importe;
                	}
                });

                // Actualizar la diferencia
                this.updateDiferencia();

	        }

        },
    }
</script>                