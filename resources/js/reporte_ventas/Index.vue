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
                            hide-details
                        ></v-text-field>
                    </template>
                    <v-date-picker v-model="till_date" @input="till_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
                </v-dialog>
            </v-col>

            <v-col class="grow">
                <v-btn color="info" class="ma-0" @click="getVentaPorMarca()">Actualizar</v-btn>
            </v-col>
        </v-row>

    <!--
    /* ====================================================================== *
            TABLE
     * ====================================================================== */
    --> 

        <br>
	
		<v-data-table 
	         :headers="[
	            { text: 'Marca', value: 'marca' },
	            { text: 'Cantidad', value: 'cantidad', align: 'right' },
                { text: 'Efectivo', value: 'efectivo', align: 'right' },
                { text: 'Tarjeta', value: 'tarjeta', align: 'right' },
	            { text: 'Total', value: 'efectivo_tarjeta', align: 'right' },
	        ]"
	        :items="venta" 
	        :sort-by="'efectivo_tarjeta'"
            :sort-desc="true"
	        class="elevation-1" 
	        hide-default-footer
            disable-pagination
            :mobile-breakpoint="0"
	    >
            <template v-slot:item.marca="{ item }">
                <a @click="getVentaMarca(item.id_marca, item.marca)">{{ item.marca }}</a>
            </template>

            <template v-slot:item.efectivo="{ item }">
                ${{ item.efectivo | number_format }}
            </template>

            <template v-slot:item.tarjeta="{ item }">

                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <span v-on="on">
                            ${{ item.tarjeta95 | number_format }}
                        </span>
                    </template>
                    <span>${{ item.tarjeta | number_format }}</span>
                </v-tooltip>

            </template>

            <template v-slot:item.efectivo_tarjeta="{ item }">
                
                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <span v-on="on">
                            ${{ item.efectivo_tarjeta | number_format }}
                        </span>
                    </template>
                    <span>
                        Marca: {{ item.parte_marca | number_format }}
                        <br>
                        PD: {{ item.parte_pd | number_format }}
                    </span>
                </v-tooltip>
                
            </template>

	        <template v-slot:body.append>
	            <td colspan="2">
	                <strong>TOTAL</strong>
	            </td>
                <td class="text-right">${{ total_efectivo | number_format }}</td>
                <td class="text-right">${{ total_tarjeta | number_format }}</td>
	            <td class="text-right">${{ total | number_format }}</td>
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
                        var found               = this.venta.filter(obj => obj.id_marca+"" == row.id_marca+"")[0];
                        var tarjeta             = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo            = !row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo_tarjeta    = (tarjeta * 0.95) + efectivo;
                        var parte_marca         = efectivo_tarjeta;
                        var parte_pd            = 0;

                        if(row.plan == 'porcentaje'){
                            parte_marca     = ( efectivo_tarjeta * (100-parseFloat(row.mensualidad)) ) / 100;
                            parte_pd        = ( efectivo_tarjeta * parseFloat(row.mensualidad) ) / 100;
                        }

                        var cantidad    = parseFloat(row.cantidad);

                        if(found == undefined){
                            var new_obj = {
                                'id_marca'          : row.id_marca,
                                'marca'             : row.marca,
                                'plan'              : row.plan,
                                'cantidad'          : cantidad,
                                'tarjeta'           : tarjeta,
                                'tarjeta95'         : tarjeta * 0.95,
                                'efectivo'          : efectivo,
                                'efectivo_tarjeta'  : efectivo_tarjeta,
                                'parte_marca'       : parte_marca,
                                'parte_pd'          : parte_pd,
                            };

                            this.venta.push(new_obj);
                        }else{
                            found.cantidad          += cantidad;
                            found.tarjeta           += tarjeta;
                            found.tarjeta95         += tarjeta * 0.95;
                            found.efectivo          += efectivo;
                            found.efectivo_tarjeta  += efectivo_tarjeta;
                            found.parte_marca       += parte_marca;
                            found.parte_pd          += parte_pd;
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


