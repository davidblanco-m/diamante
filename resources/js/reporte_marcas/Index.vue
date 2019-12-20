<template>
<div>

    <h1>Reporte de Marcas</h1>

    <br>
    
    <v-card>

        <v-card-title class="pa-0">

            <v-select
                filled
                hide-details
                :items="[
                    { value: '*', text: 'Todas' },
                    { value: 'pago_pendiente', text: 'Con Pago Pendiente' },
                    { value: 'mensualidad_pendiente', text: 'Con Mensualidad Pendiente' },
                ]"
                item-text="text"
                item-value="value"
                v-model="type"
                @change="filtered_marcaList()"
                label="Tipo"
            ></v-select>

        </v-card-title>

        <v-simple-table class="elevation-1">
            <thead>
                <tr>
                    <th></th>
                    <th>Marca</th>
                    <th>Fecha Ingreso</th>
                    <th style="width: 25%;">Comentarios</th>
                    <th class="text-center">Pagos</th>
                    <th class="text-center">Mensualidad</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in filtered_marcaList()" :key="item.id_marca">
                    <td>
                        <button type="button" class="mr-0 ml-0 v-btn v-btn--icon v-btn--round theme--light v-size--default" @click="go_to_pagos(item.id_marca)">
                            <span class="v-btn__content">
                                <!--<i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">send</i>-->
                                P
                            </span>
                        </button> 

                        &nbsp;
                        
                        <button type="button" class="mr-0 ml-0 v-btn v-btn--icon v-btn--round theme--light v-size--default" @click="go_to_mensualidad(item.id_marca)" v-show="item.plan !== 'porcentaje'">
                            <span class="v-btn__content">
                                <!--<i aria-hidden="true" class="v-icon notranslate material-icons theme--light" style="font-size: 16px;">send</i>-->
                                M
                            </span>
                        </button> 
                    </td>
                    <td>
                        {{item.marca}}
                        <small style="display: block;" class="grey--text text--darken-1">{{item.nombre_responsable}}</small>
                    </td>
                    <td>
                        {{item.created_at | date_format}}
                        <small style="display: block;" class="grey--text text--darken-1" v-show="item.plan == 'normal'">Mensualidad: ${{item.mensualidad}}</small>
                    </td>
                    <td>{{item.comentarios}}</td>
                    <td class="text-center">
                        
                        <span v-for="row in item.pagos.slice().reverse()" :key="row.cont" class="mr-1">

                            <v-tooltip top>
                                <template v-slot:activator="{ on }">
                                    <span v-on="on">

                                        <v-icon small color="green" v-show="row.status=='pagado'">check_circle</v-icon>
                                        <v-icon small color="gray" v-show="row.status=='sin_venta'">cancel</v-icon>
                                        <v-icon small color="red" v-show="row.status=='no_pagado'" @click="recordatorio_pago(item.celular, row.descripcion)">warning</v-icon>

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
                        
                        <div v-show="item.plan !== 'porcentaje'">
                            <span v-for="row in item.mensualidades.slice().reverse()" :key="row.cont" class="mr-1">

                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <span v-on="on">

                                            <v-icon small color="green" v-show="row.status=='pagado'">check_circle</v-icon>
                                            <v-icon small color="gray" v-show="row.status=='aun_no_le_toca'">cancel</v-icon>
                                            <v-icon small color="red" v-show="row.status=='no_pagado'" @click="recordatorio_mensualidad(item.celular, row.descripcion)">warning</v-icon>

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
                </tr>
            </tbody>
        </v-simple-table>
    </v-card>

</div>
</template>

<script>
    export default {
        data(){
            return {
                type            : '*',
                marcaList       : [],
            }
        },

        mounted() {
            this.getMarcaList();
        },

        methods: {
            getMonthYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('MMMM YYYY') : '';
            },

            filtered_marcaList : function(){
                var output = [];
                
                if(this.type == '*'){

                    output = this.marcaList;

                }else if(this.type == 'pago_pendiente'){

                    this.marcaList.forEach((row) => {
                        var found = row.pagos.filter(obj => obj.status=='no_pagado')[0];
                        
                        if(found !== undefined){
                            output.push(row);
                        }
                    });

                }else if(this.type == 'mensualidad_pendiente'){

                    this.marcaList.forEach((row) => {
                        if(row.plan !== 'porcentaje'){ // solo aplica para plan normal
                            var found = row.mensualidades.filter(obj => obj.status=='no_pagado')[0];
                            
                            if(found !== undefined){
                                output.push(row);
                            }
                        }
                    });

                }

                return output;
            },

            getMarcaList : function(){
                this.$root.block_ui();
                axios.post('reporte_marcas/getMarcaList').then(response => {
                    this.marcaList = response.data;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            recordatorio_pago : function(celular, quincena){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var texto       = "Hola, nos gustaría recordarte que tenemos pendiente entregarte el pago de *"+ quincena +"*, favor de pasar lo antes posible a punto diamante. \n\n ¡Muchas gracias! ";
                window.open(WhatsAppUrl+"?phone=+52"+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },

            go_to_pagos : function(marca){
                var url     = window.location.href;
                var urlBase = url.substring(0, url.lastIndexOf('/')+1);

                window.open(urlBase+"pagos?marca="+marca, '_blank')  
            },

            go_to_mensualidad : function(marca){
                var url     = window.location.href;
                var urlBase = url.substring(0, url.lastIndexOf('/')+1);

                window.open(urlBase+"mensualidad?marca="+marca, '_blank')  
            },

            recordatorio_mensualidad : function(celular, mes){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var texto       = "Hola, nos gustaría recordarte que está pendiente el pago de la mensualidad de *"+ this.getMonthYear(mes) +"* \n\n ¡Muchas gracias! ";
                window.open(WhatsAppUrl+"?phone=+52"+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },
        },
    }
</script>