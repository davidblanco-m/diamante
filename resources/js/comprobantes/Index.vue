<template>
<div>

	<h1>Comprobantes Enviados</h1>

	<br>

<!--
/* ====================================================================== *
        FILTROS
 * ====================================================================== */
-->

    <v-row>
        <v-col cols="12" sm="4">
            <v-dialog v-model="from_date_dialog" width="290px">
                <template v-slot:activator="{ on }">
                    <v-text-field
                        outlined
                        :value="formattedDate(from_date)"
                        label="Desde"
                        readonly
                        v-on="on"
                        hide-details
                    ></v-text-field>
                </template>
                <v-date-picker v-model="from_date" @input="from_date_dialog = false; getEnvioList()" :show-current="false" locale="es-mx"></v-date-picker>
            </v-dialog>
        </v-col>
        <v-col cols="12" sm="4">
            <v-dialog v-model="till_date_dialog" width="290px">
                <template v-slot:activator="{ on }">
                    <v-text-field
                        outlined
                        :value="formattedDate(till_date)"
                        label="Hasta"
                        readonly
                        v-on="on"
                        hide-details
                    ></v-text-field>
                </template>
                <v-date-picker v-model="till_date" @input="till_date_dialog = false; getEnvioList()" :show-current="false" locale="es-mx"></v-date-picker>
            </v-dialog>
        </v-col>
        <v-col cols="12" sm="4">
            <v-text-field
                outlined
                v-model="buscar"
                label="Buscar teléfono o folio"
                hide-details
                clearable
            ></v-text-field>
        </v-col>
    </v-row>

<!--
/* ====================================================================== *
        TABLE
 * ====================================================================== */
-->

    <br>

    <v-simple-table>
        <thead>
            <tr>
                <th class="text-left">Enviado</th>
                <th class="text-left">Folio</th>
                <th class="text-left">Teléfono</th>
                <th class="text-left">Envió</th>
                <th class="text-right">Total venta</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in envioListFiltrada" :key="item.id_comprobante_envio">
                <td>{{ item.fecha_envio | datetime_format }}</td>
                <td>
                    {{ item.id_venta }}
                    <div class="subtexto">Venta: {{ item.venta_fecha | datetime_format }}</div>
                    <div class="subtexto red--text" v-show="item.devuelta == 1">Devuelta</div>
                </td>
                <td>{{ item.telefono }}</td>
                <td>{{ item.usuario }}</td>
                <td class="text-right">${{ item.total | number_format }}</td>
                <td class="text-right">
                    <v-btn x-small dark color="#25D366" @click="$refs.enviarComprobante.open(item.id_venta)">
                        <v-icon x-small left>send</v-icon> Reenviar comprobante
                    </v-btn>
                </td>
            </tr>
            <tr v-show="envioListFiltrada.length == 0">
                <td colspan="6" class="text-center grey--text">No hay comprobantes enviados en estas fechas</td>
            </tr>
        </tbody>
    </v-simple-table>

    <enviar-comprobante ref="enviarComprobante" @enviado="getEnvioList()"></enviar-comprobante>

</div>
</template>

<script>
    export default {
        data(){
            return {
                from_date           : moment().subtract(7, 'days').format("YYYY-MM-DD"),
                till_date           : moment().format("YYYY-MM-DD"),
                from_date_dialog    : false,
                till_date_dialog    : false,
                buscar              : '',

                envioList           : [],
            }
        },

        computed: {
            envioListFiltrada : function(){
                var buscar = (this.buscar || '').replace(/\s/g, '');
                if(buscar == ''){
                    return this.envioList;
                }

                return this.envioList.filter(row => {
                    return (row.telefono + '').indexOf(buscar) !== -1 || (row.id_venta + '') === buscar;
                });
            },
        },

        mounted() {
            this.getEnvioList();
        },

        methods: {

            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            getEnvioList : function(){
                this.$root.block_ui();
                axios.post('comprobantes/getEnvioList', {
                    'from_date' : this.from_date,
                    'till_date' : this.till_date,
                }).then(response => {
                    this.envioList = response.data;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },
        },
    }
</script>

<style scoped>
    .subtexto{
        color: rgba(0,0,0,.54);
        font-size: 11px;
        line-height: 11px;
    }
</style>
