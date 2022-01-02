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
            <v-col cols="12" sm="3">
                <v-dialog
                    v-model="from_date_dialog"
                    width="290px"
                >
                    <template v-slot:activator="{ on }">
                        <v-text-field
                            :value="formattedDate(from_date)"
                            label="Fecha Inicial"
                            dense
                            outlined
                            readonly
                            v-on="on"
                            hide-details
                        ></v-text-field>
                    </template>
                    <v-date-picker v-model="from_date" @input="from_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
                </v-dialog>
            </v-col>

            <v-col cols="12" sm="3">
                <v-dialog
                    v-model="till_date_dialog"
                    width="290px"
                >
                    <template v-slot:activator="{ on }">
                        <v-text-field
                            :value="formattedDate(till_date)"
                            label="Fecha Final"
                            dense
                            outlined
                            readonly
                            v-on="on"
                            hide-details
                        ></v-text-field>
                    </template>
                    <v-date-picker v-model="till_date" @input="till_date_dialog = false" :show-current="false" locale="es-mx"></v-date-picker>
                </v-dialog>
            </v-col>

            <v-col cols="12" sm="3">
                <v-select
                    :items="[
                        { value: 'normal', text: 'Normal' },
                        { value: 'sin_reduccion_efectivo', text: 'Sin reducción del 5% en efectivo' },
                        { value: 'sin_reduccion_efectivo_tarjeta', text: 'Sin reducción del 5% en efectivo y tarjeta' },
                    ]"
                    dense
                    outlined
                    item-text="text"
                    item-value="value"
                    v-model="tipo"
                    label="Plan"
                    hide-details
                ></v-select>
            </v-col>

            <v-col cols="12" sm="3">
                <v-btn color="info" class="ma-0" @click="getVenta()">Actualizar</v-btn>
            </v-col>
        </v-row>

    <!--
    /* ====================================================================== *
            VENTA
     * ====================================================================== */
    --> 

        <br>
	
		<venta :venta="venta" :total_efectivo="total_efectivo" :total_tarjeta="total_tarjeta" :total="total"></venta>

    <!--
    /* ====================================================================== *
            VENTA DE PD
     * ====================================================================== */
    --> 

        <div v-show="pd_venta.length > 0">
            <br><br>

             <v-toolbar dark flat>
                <v-toolbar-title>Marcas Premium</v-toolbar-title>
            </v-toolbar>
        
            <venta :venta="pd_venta" :total_efectivo="pd_total_efectivo" :total_tarjeta="pd_total_tarjeta" :total="pd_total"></venta>
        </div>

        <br>

    <!--
    /* ====================================================================== *
            ATENCION
     * ====================================================================== */
    --> 

        <div v-show="pd_atencion.length > 0">
            <br><br>

             <v-toolbar dark flat>
                <v-toolbar-title>Atención</v-toolbar-title>
            </v-toolbar>
        
            <v-data-table 
                 :headers="[
                    { text: 'Usuario', value: 'usuario_atencion' },
                    { text: 'Total', value: 'efectivo_tarjeta', align: 'right' },
                ]"
                :items="pd_atencion" 
                :sort-by="'efectivo_tarjeta'"
                :sort-desc="true"
                class="elevation-1" 
                hide-default-footer
                disable-pagination
                :mobile-breakpoint="0"
            >
                <template v-slot:item.efectivo_tarjeta="{ item }">
                    
                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <span v-on="on">
                                ${{ item.efectivo_tarjeta | number_format }}
                            </span>
                        </template>
                        <span>
                            <!--porcentaje: {{ item.efectivo_tarjeta_5 | number_format }}-->
                        </span>
                    </v-tooltip>
                    
                </template>
            </v-data-table>
        </div>

        <br>

    </div>  

<!--
/* ====================================================================== *
        VETNA DE UNA MARCA
 * ====================================================================== */
--> 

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
                tipo                : 'normal',

        		step                : 'all_marcas',

        		/* venta de todas las marcas */

                venta               : [],
                total_tarjeta       : 0,
                total_efectivo      : 0,
                total               : 0,

                pd_venta            : [],
                pd_total_tarjeta    : 0,
                pd_total_efectivo   : 0,
                pd_total            : 0,
                pd_atencion         : [],
            }
        },

        mounted() {
            this.getVenta();

            Global.$on('getVenta', () => {
                this.getVenta();
            });

            Global.$on('goToVentaMarca', (id_marca, marca, comision_efectivo) => {
                this.step = 'single_marca';
                Global.$emit('getVentaMarca', this.from_date, this.till_date, this.tipo, id_marca, marca, comision_efectivo);
            });
        },

        methods: {
            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            getVenta : function(){
                this.step = 'all_marcas';

	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVenta', {
                    'from_date' : this.from_date,
                    'till_date' : this.till_date
                }).then(response => {
                    var output              = response.data;                
                    this.venta              = [];
                    this.pd_atencion        = [];
                    var efectivoPorcentaje  = 0.95;
                    var tarjetaPorcentaje   = 0.95;

                    if(this.tipo == 'sin_reduccion_efectivo'){
                        efectivoPorcentaje  = 1;
                    }
                    if(this.tipo == 'sin_reduccion_efectivo_tarjeta'){
                        efectivoPorcentaje  = 1;
                        tarjetaPorcentaje   = 1;   
                    }

                    output.forEach((row) => {
                        var marca_efectivoPorcentaje = efectivoPorcentaje;
                        if(row.comision_efectivo == 0){ // si la marca no tiene comision en efectivo activado, entonces no aplica
                            marca_efectivoPorcentaje  = 1;
                        }
                        if(row.marca == null){ // no aplica en otras ventas
                            marca_efectivoPorcentaje  = 1;   
                        }

                        var found               = this.venta.filter(obj => obj.id_marca+"" == row.id_marca+"")[0];
                        var tarjeta             = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo            = !row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo_tarjeta    = (tarjeta * tarjetaPorcentaje) + (efectivo * marca_efectivoPorcentaje);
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
                                'marca'             : row.marca == null ? 'Otras Ventas' : row.marca,
                                'comision_efectivo' : row.comision_efectivo,
                                'plan'              : row.plan,
                                'cantidad'          : cantidad,
                                'tarjeta'           : tarjeta,
                                'tarjeta95'         : tarjeta * tarjetaPorcentaje,
                                'efectivo'          : efectivo,
                                'efectivo95'        : efectivo * marca_efectivoPorcentaje,
                                'efectivo_tarjeta'  : efectivo_tarjeta,
                                'parte_marca'       : parte_marca,
                                'parte_pd'          : parte_pd,
                                'puntodiamante'     : row.puntodiamante,
                            };

                            this.venta.push(new_obj);
                        }else{
                            found.cantidad          += cantidad;
                            found.tarjeta           += tarjeta;
                            found.tarjeta95         += tarjeta * tarjetaPorcentaje;
                            found.efectivo          += efectivo;
                            found.efectivo95        += efectivo * marca_efectivoPorcentaje;
                            found.efectivo_tarjeta  += efectivo_tarjeta;
                            found.parte_marca       += parte_marca;
                            found.parte_pd          += parte_pd;
                        }

                        // atencion

                        if(row.puntodiamante && row.id_usuario_atencion != null){
                            console.log(row.id_usuario_atencion);
                            var found = this.pd_atencion.filter(obj => obj.id_usuario_atencion+"" == row.id_usuario_atencion+"")[0];
                            if(found == undefined){
                                var new_obj = {
                                    'id_usuario_atencion'   : row.id_usuario_atencion,
                                    'usuario_atencion'      : row.usuario_atencion,
                                    'efectivo_tarjeta'      : parseFloat(efectivo_tarjeta),
                                    'efectivo_tarjeta_5'    : parseFloat(efectivo_tarjeta) * .05,
                                };

                                this.pd_atencion.push(new_obj);
                            }else{
                                found.efectivo_tarjeta      += parseFloat(efectivo_tarjeta);
                                found.efectivo_tarjeta_5    += parseFloat(efectivo_tarjeta) * .05;
                            }
                        }
                    });

                    this.total_efectivo   = 0;
                    this.total_tarjeta    = 0;
                    this.total            = 0;
                    this.venta.forEach((row) => {
                        this.total_efectivo   += parseFloat(row.efectivo95);
                        this.total_tarjeta    += parseFloat(row.tarjeta95);
                        this.total            += parseFloat(row.efectivo_tarjeta);
                    });

                    /* VENTA PD */

                    this.pd_venta           = [];
                    this.pd_total_efectivo  = 0;
                    this.pd_total_tarjeta   = 0;
                    this.pd_total           = 0;
                    this.venta.forEach((row) => {
                        if(row.puntodiamante){
                            this.pd_venta.push(row);

                            this.pd_total_efectivo   += parseFloat(row.efectivo95);
                            this.pd_total_tarjeta    += parseFloat(row.tarjeta95);
                            this.pd_total            += parseFloat(row.efectivo_tarjeta);
                        }
                    });

	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },
        },
    }
</script>        


