<template>
<div>

<!--
/* ====================================================================== *
        PAGAR
 * ====================================================================== */
-->       

    <v-card v-if="membresia == ''">
		<v-container class="text-center pa-10">
			<v-btn color="red" fab dark>
      			<v-icon>warning</v-icon>
    		</v-btn>
			<br><br><br>
			
			<div class="overline">Membresia</div>
    		<div class="display-2">
                ${{200 | number_format}}
            </div>
    		<br>

    		<v-row style="max-width: 500px; margin: auto;">
        		<v-col class="grow">
        			<div class="overline">Plan</div>
					<div class="headline">{{currentMarca.plan}}</div>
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

	<v-card v-if="membresia != ''">
		<v-container class="text-center pa-10">
			<v-btn color="green" fab dark>
      			<v-icon>check</v-icon>
    		</v-btn>
			<br><br><br>
			
			<div class="overline">Mensualidad</div>
    		<div class="display-2">${{200 | number_format}}</div>
    		<br>

    		<v-row style="max-width: 500px; margin: auto;">
        		<v-col class="grow">
        			<div class="overline">Plan</div>
					<div class="headline">{{currentMarca.plan}}</div>
    			</v-col>
    			<v-col class="grow">
    				<div class="overline">Pagado el</div>
    				<div class="headline">
                        {{ membresia.created_at | date_format }} 
                        <br> 
                        <div class="caption" style="margin-top: -3px;">a la(s) {{ membresia.created_at | time_format }}</div>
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
                currentDate            	: '',

                membresia 				: '',
                tipo                    : 'efectivo',
            }
        },

        mounted() {
            Global.$on('getMembresia', (marca, date) => {
            	this.currentMarca 	= marca;
            	this.currentDate 	= date;
            	
                this.getMembresia();
            });
        },

        methods: {
        	getMonthYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('MMMM YYYY') : '';
            },

            getMembresia : function(){
            	if(this.currentMarca=='' || this.currentMarca==null){
                    return;
                }

                this.$root.block_ui();
                axios.post('pagos_y_mensualidad/getMembresia',{
                    id_marca   	: this.currentMarca.id_marca,
                    fecha 		: this.currentDate,
                }).then(response => {
                    this.membresia    	= response.data.membresia;
                    this.currentMarca   = response.data.marca;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            pagar : function(){
                if(confirm("¿Estás seguro?")){

                	var membresia   = {
                        id_marca            : this.currentMarca.id_marca,
                        membresia         	: 200,
                        fecha               : this.currentDate,
                    };

                    this.$root.block_ui();
                    axios.post('pagos_y_mensualidad/pagarMembresia',{
                        membresia   : membresia,
                        tipo        : this.tipo
                    }).then(response => {
                        if(response.data == ''){ // no errors
                            this.$root.show_message('success', 'Se guardó el pago correctamente');

                            Global.$emit('getMarcaResumen', this.currentMarca);
                        }else{ // errors found :(
                            this.$root.show_message('error', response.data);
                        }

                        this.getMembresia();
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

                var responsable = this.membresia.marca.nombre_responsable;
                var celular     = this.membresia.marca.celular_pais + this.membresia.marca.celular;
                var mes    		= this.getMonthYear(this.membresia.fecha);
                var total       = Vue.filter('number_format')(this.membresia.membresia);
                var fentregado  = Vue.filter('datetime_format')(this.membresia.created_at);

                var texto       = "Hola "+responsable+"!\n\n Pagaste la cantidad *$"+total+"* por membresía de *"+mes+"*\n\n Esta transacción fue realizada el *"+fentregado+"* \n\n ¡Nos alegra contar contigo! \n\n _Este es un comprobante de pago de mensualidad_ ";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            }

        },
    }
</script>	