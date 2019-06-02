<template>
<div>

<!--
/* ====================================================================== *
        VER VENTA DE TODAS LAS MARCAS
 * ====================================================================== */
-->    

	<div v-show="step == 'all_marcas'">
		<h1>Reporte de Ventas</h1>

    	<br>

    <!--
    /* ====================================================================== *
            CHOOSE DATES
     * ====================================================================== */
    --> 
        
        <v-container fluid grid-list-xl px-0>
            <v-layout row wrap align-end>
                <v-flex xs12 sm6 md4>
                    <v-dialog
                        v-model="from_date_dialog"
                        lazy
                        full-width
                        width="290px"
                    >
                        <template v-slot:activator="{ on }">
                            <v-text-field
                                :value="formattedDate(from_date)"
                                label="Fecha Inicial"
                                prepend-icon="event"
                                readonly
                                v-on="on"
                                hide-details
                            ></v-text-field>
                        </template>
                        <v-date-picker v-model="from_date" @input="from_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
                    </v-dialog>
                </v-flex>

                <v-flex xs12 sm6 md4>
                    <v-dialog
                        v-model="till_date_dialog"
                        lazy
                        full-width
                        width="290px"
                    >
                        <template v-slot:activator="{ on }">
                            <v-text-field
                                :value="formattedDate(till_date)"
                                label="Fecha Final"
                                prepend-icon="event"
                                readonly
                                v-on="on"
                                hide-details
                            ></v-text-field>
                        </template>
                        <v-date-picker v-model="till_date" @input="till_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
                    </v-dialog>
                </v-flex>

                <v-flex xs12 sm6 md4>
                    <v-btn color="info" class="ma-0" @click="getVentaPorMarca()">Actualizar</v-btn>
                </v-flex>
            </v-layout>
        </v-container>

    <!--
    /* ====================================================================== *
            TABLE
     * ====================================================================== */
    --> 
	
		<v-data-table 
	         :headers="[
	            { text: 'Marca', value: 'marca' },
	            { text: 'Cantidad', value: 'cantidad', align: 'right' },
                { text: 'Efectivo', value: 'efectivo', align: 'right' },
                { text: 'Tarjeta', value: 'tarjeta', align: 'right' },
	            { text: 'Total', value: 'efectivo_tarjeta', align: 'right' },
	        ]"
	        :items="venta" 
	        :pagination.sync="pagination"
	        class="elevation-1" 
	        hide-actions
	    >
	        <template v-slot:items="props">
	            <td>
	                <a @click="getVentaMarca(props.item.id_marca, props.item.marca)">{{ props.item.marca }}</a>
	            </td>
	            <td class="text-xs-right">{{ props.item.cantidad }}</td>
                <td class="text-xs-right">${{ props.item.efectivo | number_format }}</td>
                <td class="text-xs-right">
                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <span v-on="on">
                                ${{ props.item.tarjeta95 | number_format }}
                            </span>
                        </template>
                        <span>${{ props.item.tarjeta | number_format }}</span>
                    </v-tooltip>
                </td>
	            <td class="text-xs-right">${{ props.item.efectivo_tarjeta | number_format }}</td>
	        </template>
	        <template v-slot:footer>
	            <td colspan="2">
	                <strong>TOTAL</strong>
	            </td>
                <td class="text-xs-right">${{ total_efectivo | number_format }}</td>
                <td class="text-xs-right">${{ total_tarjeta | number_format }}</td>
	            <td class="text-xs-right">${{ total | number_format }}</td>
	        </template>
	    </v-data-table>

	</div>  

    <div v-show="step == 'single_marca'">
        <venta-marca></venta-marca>
    </div>

</div>
</template>

<script>
    export default {
        data(){
            return {
            	pagination: {
          			'sortBy'       : 'efectivo_tarjeta',
          			'descending'   : true,
                    'rowsPerPage'  : -1
        		},

                /* from & till date */

                from_date           : moment().startOf('month').format("YYYY-MM-DD"),
                from_date_dialog    : false,
                till_date           : moment().endOf('month').format("YYYY-MM-DD"),
                till_date_dialog    : false,

        		step                : 'all_marcas',

        		/* venta de todas las marcas */

                venta               : [],
                total_tarjeta       : 0,
                total_efectivo      : 0,
                total               : 0,
            }
        },

        mounted() {
            this.getVentaPorMarca();

            Global.$on('getVentaPorMarca', () => {
                this.getVentaPorMarca();
            });
        },

        methods: {
            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            getVentaPorMarca : function(){
                this.step = 'all_marcas';

	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVentaPorMarca', {
                    'from_date' : this.from_date,
                    'till_date' : this.till_date
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    output.forEach((row) => {
                        var found       = this.venta.filter(obj => obj.id_marca+"" == row.id_marca+"")[0];
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe) : 0;

                        if(found == undefined){
                            var new_obj = {
                                'id_marca'          : row.id_marca,
                                'marca'             : row.marca,
                                'cantidad'          : row.cantidad,
                                'tarjeta'           : tarjeta,
                                'tarjeta95'         : tarjeta * 0.95,
                                'efectivo'          : efectivo,
                                'efectivo_tarjeta'  : (tarjeta * 0.95) + efectivo
                            };

                            this.venta.push(new_obj);
                        }else{
                            found.cantidad          += row.cantidad;
                            found.tarjeta           += tarjeta;
                            found.tarjeta95         += tarjeta * 0.95;
                            found.efectivo          += efectivo;
                            found.efectivo_tarjeta  += (tarjeta * 0.95) + efectivo;
                        }
                    });

                    this.total_efectivo   = 0;
                    this.total_tarjeta    = 0;
                    this.total            = 0;
                    this.venta.forEach((row) => {
                        this.total_efectivo   += parseFloat(row.efectivo);
                        this.total_tarjeta    += parseFloat(row.tarjeta95);
                        this.total            += parseFloat(row.efectivo_tarjeta);
                    });
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            getVentaMarca : function(id_marca, marca){
                this.step = 'single_marca';

                Global.$emit('getVentaMarca', this.from_date, this.till_date, id_marca, marca);
            },
        },
    }
</script>        


