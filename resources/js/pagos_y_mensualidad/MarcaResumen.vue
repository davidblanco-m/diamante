<template>
<div>

    <v-simple-table class="elevation-1" dense>
        <thead>
            <tr>
                <th class="text-center">Pagos</th>
                <th class="text-center">Mensualidad</th>
                <th class="text-center">Membresía</th>
            </tr>
        </thead>
        <tbody>
            <tr v-show="!loading">
                <td class="text-center">
                    
                    <span v-for="row in pagos.slice().reverse()" :key="row.cont" class="mr-1">

                        <v-tooltip top>
                            <template v-slot:activator="{ on }">
                                <span v-on="on">

                                    <v-icon small color="green" v-show="row.status=='pagado'">check_circle</v-icon>
                                    <v-icon small color="gray" v-show="row.status=='sin_venta'">cancel</v-icon>
                                    <v-icon small color="red" v-show="row.status=='no_pagado'" @click="recordatorio_pago(currentMarca.celular_pais + currentMarca.celular, row.descripcion)">warning</v-icon>

                                </span>
                            </template>
                            <span>
                                {{row.descripcion}}
                                <br>
                                {{ row.status=='pagado' ? 'Ya se pagó' : (row.status=='sin_venta' ? 'No tuvo venta' : 'No se ha pagado') }}
                            </span>
                        </v-tooltip>

                    </span>

                </td>
                <td class="text-center">
                    
                    <div v-show="currentMarca.plan !== 'porcentaje'">
                        <span v-for="row in mensualidades.slice().reverse()" :key="row.cont" class="mr-1">

                            <v-tooltip top>
                                <template v-slot:activator="{ on }">
                                    <span v-on="on">

                                        <v-icon small color="green" v-show="row.status=='pagado'">check_circle</v-icon>
                                        <v-icon small color="gray" v-show="row.status=='aun_no_le_toca'">cancel</v-icon>
                                        <v-icon small color="red" v-show="row.status=='no_pagado'" @click="recordatorio_mensualidad(currentMarca.celular_pais + currentMarca.celular, row.descripcion)">warning</v-icon>

                                    </span>
                                </template>
                                <span>
                                    {{getMonthYear(row.descripcion)}}
                                    <br>
                                    {{ row.status=='pagado' ? 'Ya pagó' : (row.status=='aun_no_le_toca' ? 'Aún no le toca pagar' : 'No ha pagado') }}
                                </span>
                            </v-tooltip>

                        </span>
                    </div>

                </td>
                <td class="text-center">
                
                    <span v-for="row in membresias.slice().reverse()" :key="row.cont" class="mr-1">

                        <v-tooltip top>
                            <template v-slot:activator="{ on }">
                                <span v-on="on">

                                    <v-icon small color="green" v-show="row.status=='pagado'">check_circle</v-icon>
                                    <v-icon small color="red" v-show="row.status=='no_pagado'" @click="recordatorio_membresia(currentMarca.celular_pais + currentMarca.celular, row.descripcion)">warning</v-icon>

                                </span>
                            </template>
                            <span>
                                {{formatDate(row.descripcion)}}
                                <br>
                                {{ row.status=='pagado' ? 'Ya pagó' : (row.status=='aun_no_le_toca' ? 'Aún no le toca pagar' : 'No ha pagado') }}
                            </span>
                        </v-tooltip>

                    </span>

                </td>
            </tr>
            <tr v-show="loading">
                <td class="text-center" colspan="2">Cargando...</td>
            </tr>
        </tbody>
    </v-simple-table>

</div>
</template>

<script>
    export default {
        data(){
            return {
                currentMarca        : '',
                pagos               : [],                
                mensualidades       : [],
                membresias          : [],
                loading             : false,
            }
        },

        mounted() {
            Global.$on('getMarcaResumen', (marca) => {
            	this.currentMarca 	= marca;
            	
                this.getMarcaResumen();
            });
        },

        methods: {

            getMonthYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('MMMM YYYY') : '';
            },

            formatDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM YYYY') : '';
            },
        	
            getMarcaResumen : function(){
                if(this.currentMarca == '' || this.currentMarca == null) return;

                this.loading = true;
                axios.post('pagos_y_mensualidad/getMarcaResumen', {
                    'id_marca'  : this.currentMarca.id_marca
                }).then(response => {
                    this.pagos          = response.data.pagos;
                    this.mensualidades  = response.data.mensualidades;
                    this.membresias     = response.data.membresias;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.loading = false;
                });
            },

            recordatorio_pago : function(celular, quincena){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var texto       = "Hola, nos gustaría recordarte que tenemos pendiente entregarte el pago de *"+ quincena +"*, favor de pasar lo antes posible a punto diamante. \n\n ¡Muchas gracias! ";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },

            recordatorio_mensualidad : function(celular, mes){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var texto       = "Hola, nos gustaría recordarte que está pendiente el pago de la mensualidad de *"+ this.getMonthYear(mes) +"* \n\n ¡Muchas gracias! ";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },

            recordatorio_membresia : function(celular, mes){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var texto       = "Hola, nos gustaría recordarte que está pendiente el pago de la membresía de *"+ this.formatDate(mes) +"* \n\n ¡Muchas gracias! ";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },

        },
    }
</script>	