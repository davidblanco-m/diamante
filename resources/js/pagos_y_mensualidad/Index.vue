<template>
<div>

    <h1>Pagos y Mensualidades</h1>

    <br>

<!-- 
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->
    
    <v-row>
        <v-col md="5" sm="12" cols="12">
            <v-autocomplete 
                outlined
                hide-details
                v-model="currentMarca" 
                :items="marcaList" 
                item-text="marca" 
                label="Marca" 
                :return-object="true"
                @change="refreshResumen(); setFechasMembresia(); refreshTab();"
            >
            </v-autocomplete>
        </v-col>
        <v-col md="7" sm="12" cols="12" v-show="currentMarca!='' && currentMarca!=null">
            <marca-resumen></marca-resumen>
        </v-col>
    </v-row>

    <br>
    <v-divider></v-divider>
    <br>

    <v-alert :value="true" color="info" icon="info" outlined v-show="currentMarca=='' || currentMarca==null">
        Selecciona una marca
    </v-alert>

    <div v-show="currentMarca!='' && currentMarca!=null">

    <!-- 
    /* ====================================================================== *
            TABS
     * ====================================================================== */
    -->

        <v-row>
            <v-col md="8" sm="6" cols="12">

                <v-tabs v-model="tab" @change="refreshTab()" background-color="grey lighten-4">
                    <v-tab>Pagos</v-tab>
                    <v-tab>Mensualidad</v-tab>
                    <v-tab>Membresia</v-tab>
                </v-tabs>

            </v-col>
            <v-col md="4" sm="6" cols="12" v-show="tab==0">

                <v-select 
                    class="mt-1"
                    dense
                    outlined
                    hide-details
                    v-model="currentPago" 
                    return-object
                    :items="pagoList" 
                    item-text="descripcion" 
                    label="Pago" 
                    @change="refreshTab()"
                >
                </v-select>

            </v-col>
            <v-col md="4" sm="6" v-show="tab==1">

                <v-select 
                    class="mt-1"
                    dense
                    outlined
                    hide-details
                    v-model="currentMonth" 
                    :items="monthList" 
                    label="Mensualidad" 
                    @change="refreshTab()"
                >
                    <template v-slot:selection="data">
                        {{ getMonthYear(data.item) }}
                    </template>
                    <template v-slot:item="data">
                        {{ getMonthYear(data.item) }} 
                    </template>
                </v-select>

            </v-col>
            <v-col md="4" sm="6" v-show="tab==2">

                <v-select 
                    class="mt-1"
                    dense
                    outlined
                    hide-details
                    v-model="currentMembresia" 
                    :items="membresiaList" 
                    label="Membresía" 
                    @change="refreshTab()"
                >
                    <template v-slot:selection="data">
                        {{ formatDate(data.item) }} 
                    </template>
                    <template v-slot:item="data">
                        {{ formatDate(data.item) }} 
                    </template>
                </v-select>

            </v-col>
        </v-row>

        <br>

    <!-- 
    /* ====================================================================== *
            PAGOS, MENSUALIDAD O MEMBRESIA
     * ====================================================================== */
    -->

        <pagos v-show="tab==0"></pagos>
        <fechas-de-pago v-show="tab==0"></fechas-de-pago>
        <mensualidad v-show="tab==1"></mensualidad>
        <membresia v-show="tab==2"></membresia>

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
                tab                     : 0, // 0 or 1 (pagos o mensualidad)

                currentPago             : '',
                pagoList                : [],
                currentMonth            : '',
                monthList               : [],
                currentMembresia        : '',
                membresiaList           : [],

                pago_marca              : '',
                venta                   : [],
                total_tarjeta           : 0,
                total_efectivo          : 0,
                total                   : 0,
            }
        },

        mounted() {
            this.getData();

            Global.$on('getData', () => {
                this.getData();
            });

            var url                 = new URL(window.location.href);
            this.default_id_marca   = url.searchParams.get("marca");
        },

        methods: {
            getMonthYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('MMMM YYYY') : '';
            },

            formatDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM YYYY') : '';
            },

            getData : function(){
                this.$root.block_ui();
                axios.post('pagos_y_mensualidad/getData').then(response => {
                    this.marcaList      = response.data['marcaList'];
                    this.pagoList       = response.data['pagoList'];
                    this.monthList      = response.data['monthList'];
                    
                    if(this.pagoList.length > 0){
                        this.currentPago = this.pagoList[0];
                    }

                    if(this.monthList.length > 0){
                        this.currentMonth = this.monthList[0];
                    }

                    if(this.default_id_marca != ''){ // set default
                        var found               = this.marcaList.filter((obj) => { return obj.id_marca+'' === this.default_id_marca+''; })[0];
                        this.currentMarca       = found !== undefined ? found : '';
                        this.default_id_marca   = '';
                    }

                    this.refreshResumen();
                    this.refreshTab();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            setFechasMembresia : function(){
                var dates       = [];
                var startDate   = moment(this.currentMarca.created_at, 'YYYY-MM-DD');
                var endDate     = moment();

                dates.push(startDate.clone().format('YYYY-MM-DD'));
                while(startDate.add(6, 'months').diff(endDate) < 0) {
                    dates.push(startDate.clone().format('YYYY-MM-DD'));
                }

                this.membresiaList = dates.slice().reverse();

                if(this.membresiaList.length > 0){
                    this.currentMembresia = this.membresiaList[0];
                }
            },

            refreshResumen : function(){
                Global.$emit('getMarcaResumen', this.currentMarca);
            },

            refreshTab : function(){
                if(this.tab == 0){
                    Global.$emit('getPagoMarca', this.currentMarca, this.currentPago);
                }else if(this.tab == 1){
                    Global.$emit('getMensualidad', this.currentMarca, this.currentMonth);
                }else if(this.tab == 2){
                    Global.$emit('getMembresia', this.currentMarca, this.currentMembresia);
                }
            }

        },
    }
</script>