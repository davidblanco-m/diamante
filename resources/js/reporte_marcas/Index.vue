<template>
<div>

    <h1>Reporte de Marcas</h1>

    <br>
    
    <v-card>

        <v-simple-table class="elevation-1">
            <thead>
                <tr>
                    <th>Marca</th>
                    <th>Nombre del Responsable</th>
                    <th>Fecha Ingreso</th>
                    <th>Celular</th>
                    <th class="text-center">Pagos</th>
                    <th class="text-center">Mensualidad</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in marcaList" :key="item.id_marca">
                    <td>{{item.marca}}</td>
                    <td>{{item.nombre_responsable}}</td>
                    <td>{{item.created_at | date_format}}</td>
                    <td>{{item.celular}}</td>
                    <td class="text-center">
                        
                        <span v-for="row in item.pagos.slice().reverse()" :key="row.cont" class="mr-1">

                            <v-tooltip top>
                                <template v-slot:activator="{ on }">
                                    <span v-on="on">

                                        <v-icon small color="green" v-show="row.status=='pagado'">check_circle</v-icon>
                                        <v-icon small color="gray" v-show="row.status=='sin_venta'">cancel</v-icon>
                                        <v-icon small color="red" v-show="row.status=='no_pagado'">warning</v-icon>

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

            recordatorio_mensualidad : function(celular, mes){
                var texto       = "Hola, nos gustaría recordarte que está pendiente el pago de la mensualidad de *"+ this.getMonthYear(mes) +"* \n\n ¡Muchas gracias! ";
                window.open("https://web.whatsapp.com/send?phone=+52"+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },
        },
    }
</script>