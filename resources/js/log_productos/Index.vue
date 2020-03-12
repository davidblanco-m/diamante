<template>
<div>

    <h1>Log de Productos</h1>

    <br>

<!--
/* ====================================================================== *
        FECHAS
 * ====================================================================== */
-->        

    <v-row>
        <v-col class="grow">
            <v-dialog
                v-model="from_date_dialog"
                width="290px"
            >
                <template v-slot:activator="{ on }">
                    <v-text-field
                        :value="formattedDate(from_date)"
                        label="Fecha Inicial"
                        outlined
                        readonly
                        v-on="on"
                        dense
                        hide-details
                    ></v-text-field>
                </template>
                <v-date-picker v-model="from_date" @input="from_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
            </v-dialog>
        </v-col>

        <v-col class="grow">
            <v-dialog
                v-model="till_date_dialog"
                width="290px"
            >
                <template v-slot:activator="{ on }">
                    <v-text-field
                        :value="formattedDate(till_date)"
                        label="Fecha Final"
                        outlined
                        readonly
                        v-on="on"
                        dense
                        hide-details
                    ></v-text-field>
                </template>
                <v-date-picker v-model="till_date" @input="till_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
            </v-dialog>
        </v-col>

        <v-col class="grow">
            <v-autocomplete 
                :items="marcaList" 
                item-text="marca" 
                outlined
                hide-details
                label="Marca"
                v-model="marca"
                :return-object="true"
                dense
            ></v-autocomplete>
        </v-col>

        <v-col class="grow">
            <v-btn color="info" class="ma-0" @click="getLogSockList()">Actualizar</v-btn>
        </v-col>
    </v-row>

<!--
/* ====================================================================== *
        LOG STOC LIST
 * ====================================================================== */
-->    

    <br>

    <v-data-table
        :headers="[
            { text: 'Fecha', value: 'created_at' },
            { text: 'Transacción', value: 'transaccion' },
            { text: 'Descripción', value: 'descripcion' },
            { text: 'Código de Barra', value: 'cbarra', width:'20%' },
            { text: 'Producto', value: 'producto' },
        ]"
        :items="logStockList"
        :items-per-page="50"
        class="elevation-1"
    >
        <template v-slot:item.producto="{ item }">
            {{ item.producto.nombre }}
            <br>
            <small>{{ item.producto.descripcion }} de {{item.producto.marca.marca}}</small>
        </template>
    </v-data-table>    

</div>
</template>

<script>
    export default {
        data(){
            return {

                /* from & till date */

                from_date           : moment().format("YYYY-MM-DD"),
                from_date_dialog    : false,
                till_date           : moment().format("YYYY-MM-DD"),
                till_date_dialog    : false,

                /* Vars */

                marcaList               : [],
                marca                   : {},
                logStockList            : [],
            }
        },

        mounted() {
            this.getMarcaList();
        },

        methods: {
            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            getMarcaList : function(){
                this.$root.block_ui();
                axios.post('log_productos/getMarcaList').then(response => {
                    this.marcaList      = response.data;

                    var todas           =   {
                                                id_marca    : '*',
                                                marca       : 'Todas',
                                            };
                    this.marca          = todas;
                    this.marcaList.unshift(todas);

                    this.getLogSockList();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getLogSockList : function(){
                this.$root.block_ui();
                axios.post('log_productos/getLogStockList', {
                    'id_marca'  : this.marca.id_marca,
                    'from_date' : this.from_date,
                    'till_date' : this.till_date
                }).then(response => {
                    this.logStockList              = response.data;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },
        },
    }
</script>