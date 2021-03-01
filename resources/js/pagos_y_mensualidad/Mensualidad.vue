<template>
<div>

<!--
/* ====================================================================== *
        PAGAR
 * ====================================================================== */
-->    

    <v-card v-if="mensualidad == ''">
		<v-container class="text-center pa-10">
			<v-btn color="red" fab dark>
      			<v-icon>warning</v-icon>
    		</v-btn>
			<br><br><br>
			
			<div class="overline">Mensualidad</div>
    		<div class="display-2">
                <span v-show="!currentMarca.ajuste">

                    <span style="text-decoration: line-through;">${{currentMarca.mensualidad | number_format}}</span>
                    
                    &nbsp;

                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <span v-on="on">
                                ${{ajuste_mensualidad | number_format}}
                            </span>
                        </template>
                        <span>
                            Costo Diario: ${{ajuste_costo_diario | number_format}}
                            <br>
                            Dias Faltantes: {{ajuste_dias_faltantes}}
                        </span>
                    </v-tooltip>

                </span>
                <span v-show="currentMarca.ajuste">
                    ${{currentMarca.mensualidad | number_format}}
                </span>
            </div>
    		<br>

    		<v-row style="max-width: 500px; margin: auto;">
        		<v-col class="grow">
        			<div class="overline">Plan</div>
					<div class="headline">{{currentMarca.plan}}</div>
    			</v-col>
    			<v-col class="grow">
    				<div class="overline">Pagar antes de:</div>
    				<div class="headline">{{ getDayOfPayment(currentMarca.created_at) }}</div>
    			</v-col>
                <v-col class="grow">
                    <div class="overline">Ajuste</div>
                    <div class="headline">
                        <v-icon small color="green" v-show="currentMarca.ajuste">check_circle</v-icon>
                        <v-icon small color="red" v-show="!currentMarca.ajuste">cancel</v-icon>
                    </div>
                </v-col>
    		</v-row>
    		<br>

    		<div class="overline">Comentarios</div>
    		<div class="body-1">{{currentMarca.comentarios}}</div>
    		<br><br>

            <v-row dense style="max-width: 500px; margin: auto;">
                <v-col cols="6" sm="6" md="6">
                    <v-select
                        :items="[
                            { value: 'efectivo', text: 'Efectivo' },
                            { value: 'tarjeta', text: 'Tarjeta' },
                            { value: 'transferencia', text: 'Transferencia' },
                        ]"
                        item-text="text"
                        item-value="value"
                        v-model="tipo"
                        label="Tipo"
                        outlined
                        dense
                    ></v-select>
                </v-col>
                <v-col cols="6" sm="6" md="6" class="text-left">
                    <v-btn block color="success" @click="pagar()">Pagar</v-btn>
                </v-col>
            </v-row>
		</v-container>		
	</v-card>

<!--
/* ====================================================================== *
        PAGADO
 * ====================================================================== */
-->        

	<v-card v-if="mensualidad != ''">
		<v-container class="text-center pa-10">
			<v-btn color="green" fab dark>
      			<v-icon>check</v-icon>
    		</v-btn>
			<br><br><br>
			
			<div class="overline">Mensualidad</div>
    		<div class="display-2">${{mensualidad.mensualidad | number_format}}</div>
    		<br>

    		<v-row style="max-width: 500px; margin: auto;">
        		<v-col class="grow">
        			<div class="overline">Plan</div>
					<div class="headline">{{mensualidad.plan}}</div>
    			</v-col>
    			<v-col class="grow">
    				<div class="overline">Pagado el</div>
    				<div class="headline">
                        {{ mensualidad.created_at | date_format }} 
                        <br> 
                        <div class="caption" style="margin-top: -3px;">a la(s) {{ mensualidad.created_at | time_format }}</div>
                    </div>
    			</v-col>
    		</v-row>
    		<br><br>

    		<v-btn color="info" @click="enviar_comprobante()">Enviar Comprobante</v-btn>
		</v-container>		
	</v-card>

</div>
</template>

<script>
    export default {
        data(){
            return {
                currentMarca            : '',
                currentMonth            : '',

                mensualidad 			: '',
                tipo                    : 'efectivo',

                ajuste_mensualidad      : 0,
                ajuste_costo_diario     : 0,
                ajuste_dias_faltantes   : 0,
            }
        },

        mounted() {
            Global.$on('getMensualidad', (marca, month) => {
            	this.currentMarca 	= marca;
            	this.currentMonth 	= month;
            	
                this.getMensualidad();
            });
        },

        methods: {
            setMensualidad : function(){
                if(this.currentMarca.plan == 'normal' && !this.currentMarca.ajuste){
                    
                    this.ajuste_costo_diario    = parseFloat(this.currentMarca.mensualidad) / 30;
                    var fecha_ingreso           = moment(this.currentMarca.created_at, 'YYYY-MM-DD');

                    if(fecha_ingreso.date() <= 8){ // no se ocupa hacer ajuste, solo cobrale el mes completo y decirle que su fecha de pago serán los días 08 del mes
                        this.ajuste_mensualidad = this.currentMarca.mensualidad;
                    }else{
                        var current_date            = moment(this.currentMonth, 'YYYY-MM-DD');
                        var pagar_antes_de          = fecha_ingreso.clone().set('month', current_date.month()); // se debería pagar antes de esta fecha
                        var next_08                 = pagar_antes_de.clone().add(1, 'month').set('date', 8); // trae el siguiente 08 que sigue
                        this.ajuste_dias_faltantes  = next_08.diff(pagar_antes_de, 'days'); // cuantos dias faltan para pagar

                        this.ajuste_mensualidad     = this.ajuste_dias_faltantes * this.ajuste_costo_diario;
                    }
            
                }else{
                    this.ajuste_mensualidad      = 0;
                    this.ajuste_costo_diario     = 0;
                    this.ajuste_dias_faltantes   = 0;
                }
            },

        	getDayOfPayment : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD') + ' de ' + moment(this.currentMonth, 'YYYY-MM-DD').format('MMMM') : '';
            },

        	getMonthYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('MMMM YYYY') : '';
            },

            getMensualidad : function(){
            	if(this.currentMarca=='' || this.currentMarca==null){
                    return;
                }

                this.$root.block_ui();
                axios.post('pagos_y_mensualidad/getMensualidad',{
                    id_marca   	: this.currentMarca.id_marca,
                    fecha 		: this.currentMonth,
                }).then(response => {
                    this.mensualidad    = response.data.mensualidad;
                    this.currentMarca   = response.data.marca;

                    this.setMensualidad();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            pagar : function(){
                if(confirm("¿Estás seguro?")){

                	var mensualidad   = {
                        id_marca            : this.currentMarca.id_marca,
                        plan    	        : this.currentMarca.plan,
                        mensualidad         : this.currentMarca.ajuste ? this.currentMarca.mensualidad : this.ajuste_mensualidad,
                        fecha               : this.currentMonth,
                    };

                    this.$root.block_ui();
                    axios.post('pagos_y_mensualidad/pagarMensualidad',{
                        mensualidad     : mensualidad,
                        tipo            : this.tipo
                    }).then(response => {
                        if(response.data == ''){ // no errors
                            this.$root.show_message('success', 'Se guardó el pago correctamente');

                            Global.$emit('getMarcaResumen', this.currentMarca);
                        }else{ // errors found :(
                            this.$root.show_message('error', response.data);
                        }

                        this.getMensualidad();
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops! Algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });

                }
            },

            enviar_comprobante : function(){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var responsable = this.mensualidad.marca.nombre_responsable;
                var celular     = this.mensualidad.marca.celular_pais + this.mensualidad.marca.celular;
                var mes    		= this.getMonthYear(this.mensualidad.fecha);
                var total       = Vue.filter('number_format')(this.mensualidad.mensualidad);
                var fentregado  = Vue.filter('datetime_format')(this.mensualidad.created_at);

                var texto       = "Hola "+responsable+"!\n\n Pagaste la cantidad *$"+total+"* por la mensualidad de *"+mes+"*\n\n Esta transacción fue realizada el *"+fentregado+"* \n\n ¡Nos alegra contar contigo! \n\n _Este es un comprobante de pago de mensualidad_ ";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            }

        },
    }
</script>	