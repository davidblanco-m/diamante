<template>
<div>
	
	<h1>{{marca}}</h1>

	<br>

	<v-btn color="info" class="ma-0 mb-2" @click="goback()">Regresar</v-btn>

	<v-data-table 
         :headers="[
            { text: 'Producto', value: 'producto' },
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
        <template v-slot:item.producto="{ item }">
            <a @click="getVentaMarcaDetalle(item.id_producto)">
                {{ item.nombre }}
            </a>
        </template>

        <template v-slot:item.efectivo="{ item }">
            <v-tooltip top>
                <template v-slot:activator="{ on }">
                    <span v-on="on">
                        ${{ item.efectivo95 | number_format }}
                    </span>
                </template>
                <span>${{ item.efectivo | number_format }}</span>
            </v-tooltip>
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
            ${{ item.efectivo_tarjeta | number_format }}
        </template>

        <template v-slot:body.append>
            <tr>
                <td colspan="2">
                    <strong>TOTAL</strong>
                </td>
                <td class="text-right">${{ total_efectivo | number_format }}</td>
                <td class="text-right">${{ total_tarjeta | number_format }}</td>
                <td class="text-right">${{ total | number_format }}</td>
            </tr>
        </template>
    </v-data-table>

    <venta-marca-detalle></venta-marca-detalle>

</div>
</template>

<script>
    export default {
        data(){
            return {
            	
                from_date           : '',
                till_date           : '',
                tipo                : 'normal',
                id_marca            : '',
                marca               : '',
                comision_efectivo   : '',
                
                venta               : [],
                total_tarjeta       : 0,
                total_efectivo      : 0,
                total               : 0,
            }
        },

        mounted() {
            Global.$on('getVentaMarca', (from_date, till_date, tipo, id_marca, marca, comision_efectivo) => {
                this.getVentaMarca(from_date, till_date, tipo, id_marca, marca, comision_efectivo);
            });
        },

        methods: {
            getVentaMarca : function(from_date, till_date, tipo, id_marca, marca, comision_efectivo){
                this.from_date  = from_date;
                this.till_date  = till_date;
                this.tipo       = tipo;
                this.id_marca   = id_marca;
                this.marca      = marca;
                this.comision_efectivo = comision_efectivo;

	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVentaMarca', {
                    'from_date' : this.from_date,
                    'till_date' : this.till_date,
                    'id_marca'  : this.id_marca,
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    var efectivoPorcentaje  = 0.95;
                    var tarjetaPorcentaje   = 0.95;

                    if(this.tipo == 'sin_reduccion_efectivo'){
                        efectivoPorcentaje  = 1;
                    }
                    if(this.tipo == 'sin_reduccion_efectivo_tarjeta'){
                        efectivoPorcentaje  = 1;
                        tarjetaPorcentaje   = 1;   
                    }

                    if(comision_efectivo == false){ // si la marca no tiene comision en efectivo activado, entonces no aplica
                        efectivoPorcentaje  = 1;   
                    }
                    if(this.id_marca == null){ // no aplica en otras ventas
                        efectivoPorcentaje  = 1;   
                    }

                    output.forEach((row) => {
                        var found       = this.venta.filter(obj => obj.id_producto+"" == row.id_producto+"")[0];
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe) : 0;

                        var cantidad    = parseFloat(row.cantidad);

                        if(found == undefined){
                            var new_obj = {
                                'id_producto'       : row.id_producto,
                                'nombre'            : row.id_producto == null ? 'Otras Ventas ' : row.nombre,
                                'cantidad'          : cantidad,
                                'tarjeta'           : tarjeta,
                                'tarjeta95'         : tarjeta * tarjetaPorcentaje,
                                'efectivo'          : efectivo,
                                'efectivo95'        : efectivo * efectivoPorcentaje,
                                'efectivo_tarjeta'  : (tarjeta * tarjetaPorcentaje) + (efectivo * efectivoPorcentaje)
                            };

                            this.venta.push(new_obj);
                        }else{
                            found.cantidad          += cantidad;
                            found.tarjeta           += tarjeta;
                            found.tarjeta95         += tarjeta * tarjetaPorcentaje;
                            found.efectivo          += efectivo;
                            found.efectivo95        += efectivo * efectivoPorcentaje;
                            found.efectivo_tarjeta  += (tarjeta * tarjetaPorcentaje) + (efectivo * efectivoPorcentaje);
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
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            getVentaMarcaDetalle : function(id_producto){
                Global.$emit('getVentaMarcaDetalle', this.from_date, this.till_date, this.tipo, this.comision_efectivo, id_producto);
            },

            goback : function(){
                Global.$emit('getVenta');
            }
        },
    }
</script>        


