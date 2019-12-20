<template>
<div>

    <h1>Mensualidad</h1>

    <br>

<!-- 
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->
    
    <v-alert :value="true" color="info" icon="info" outlined v-if="currentMonth=='' || currentMonth==null">
        No se ha capturado ninguna fecha de pago
    </v-alert>

    <div v-if="currentMonth!='' && currentMonth!=null">

        <v-row>
            <v-col class="grow">
                <v-combobox 
                    outlined
                    hide-details
                    v-model="currentMarca" 
                    :items="marcaList" 
                    item-text="marca" 
                    label="Marca" 
                    @change="getMensualidad()"
                >
                </v-combobox>
            </v-col>

            <v-col class="grow">
                <v-combobox 
                    outlined
                    hide-details
                    v-model="currentMonth" 
                    :items="monthList" 
                    label="Mensualidad" 
                    @change="getMensualidad()"
                >
                	<template v-slot:selection="data">
						{{ getMonthYear(data.item) }}
					</template>
					<template v-slot:item="data">
					    {{ getMonthYear(data.item) }} 
					</template>
                </v-combobox>
            </v-col>
        </v-row>

        <br>

        <v-alert :value="true" color="info" icon="info" outlined v-if="currentMarca=='' || currentMarca==null">
            Selecciona una marca
        </v-alert>

    </div>

<!--
/* ====================================================================== *
        VENTA
 * ====================================================================== */
--> 

    <div v-if="currentMonth!='' && currentMonth!=null && currentMarca!='' && currentMarca!=null">
    
        <v-card v-if="mensualidad == ''">
			<v-container class="text-center pa-10">
				<v-btn color="red" fab dark>
          			<v-icon>warning</v-icon>
        		</v-btn>
				<br><br><br>
				
				<div class="overline">Mensualidad</div>
        		<div class="display-2">${{currentMarca.mensualidad | number_format}}</div>
        		<br>

        		<v-row style="max-width: 500px; margin: auto;">
            		<v-col class="grow">
            			<div class="overline">Plan</div>
						<div class="headline">{{currentMarca.plan}}</div>
	    			</v-col>
	    			<v-col class="grow">
	    				<div class="overline">Pagar antes del</div>
        				<div class="headline">{{ getDayOfPayment(currentMarca.created_at) }}</div>
	    			</v-col>
	    		</v-row>
        		<br>

        		<div class="overline">Comentarios</div>
        		<div class="body-1">{{currentMarca.comentarios}}</div>
        		<br><br>

        		<v-btn color="success" @click="pagar()">Pagar</v-btn>
			</v-container>		
		</v-card>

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

</div>
</template>

<script>
    export default {
        data(){
            return {
                default_id_marca        : '',
                currentMarca            : '',
                marcaList               : [],
                currentMonth            : '',
                monthList               : [],

                mensualidad 			: '',
            }
        },

        mounted() {
            this.getData();

            var url                 = new URL(window.location.href);
            this.default_id_marca   = url.searchParams.get("marca");
        },

        methods: {
        	getDayOfPayment : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD') + ' de ' + moment(this.currentMonth, 'YYYY-MM-DD').format('MMMM') : '';
            },

        	getMonthYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('MMMM YYYY') : '';
            },

            getData : function(){
                this.$root.block_ui();
                axios.post('mensualidad/getData').then(response => {
                    this.marcaList      = response.data['marcaList'];
                    this.monthList      = response.data['monthList'];

                    if(this.monthList.length > 0){
                        this.currentMonth = this.monthList[0];
                    }

                    if(this.default_id_marca != ''){ // set default
                        var found               = this.marcaList.filter((obj) => { return obj.id_marca+'' === this.default_id_marca+''; })[0];
                        this.currentMarca       = found !== undefined ? found : '';
                        this.default_id_marca   = '';
                    }

                    this.getMensualidad();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getMensualidad : function(){
            	if(this.currentMarca=='' || this.currentMarca==null){
                    return;
                }

                this.$root.block_ui();
                axios.post('mensualidad/getMensualidad',{
                    id_marca   	: this.currentMarca.id_marca,
                    fecha 		: this.currentMonth,
                }).then(response => {
                    this.mensualidad = response.data;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            pagar : function(){
                if(confirm("¿Estás seguro?")){

                	var mensualidad   = {
                        id_marca    : this.currentMarca.id_marca,
                        plan    	: this.currentMarca.plan,
                        mensualidad : this.currentMarca.mensualidad,
                        fecha       : this.currentMonth,
                    };

                    this.$root.block_ui();
                    axios.post('mensualidad/pagar',{
                        mensualidad   : mensualidad,
                    }).then(response => {
                        if(response.data == ''){ // no errors
                            this.$root.show_message('success', 'Se guardó el pago correctamente');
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
                var celular     = this.mensualidad.marca.celular;
                var mes    		= this.getMonthYear(this.mensualidad.fecha);
                var total       = Vue.filter('number_format')(this.mensualidad.mensualidad);
                var fentregado  = Vue.filter('datetime_format')(this.mensualidad.created_at);

                var texto       = "Hola "+responsable+"!\n\n Pagaste la cantidad *$"+total+"* por la mensualidad de *"+mes+"*\n\n Esta transacción fue realizada el *"+fentregado+"* \n\n ¡Nos alegra contar contigo! \n\n _Este es un comprobante de pago de mensualidad_ ";
                window.open(WhatsAppUrl+"?phone=+52"+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            }

        },
    }
</script>