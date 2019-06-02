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
        :pagination.sync="pagination"
        class="elevation-1" 
        hide-actions
    >
        <template v-slot:items="props">
            <td>
                <a @click="getVentaMarcaDetalle(props.item.id_producto)">
                	{{ props.item.nombre }}
                </a>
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

    <venta-marca-detalle></venta-marca-detalle>

</div>
</template>

<script>
    export default {
        data(){
            return {
            	pagination: {
          			'sortBy'       : 'importe',
          			'descending'   : true,
                    'rowsPerPage'  : -1
        		},

                from_date           : '',
                till_date           : '',
                id_marca            : '',
                marca               : '',
                
                venta               : [],
                total_tarjeta       : 0,
                total_efectivo      : 0,
                total               : 0,
            }
        },

        mounted() {
            Global.$on('getVentaMarca', (from_date, till_date, id_marca, marca) => {
                this.getVentaMarca(from_date, till_date, id_marca, marca);
            });
        },

        methods: {
            getVentaMarca : function(from_date, till_date, id_marca, marca){
                this.from_date  = from_date;
                this.till_date  = till_date;
                this.id_marca   = id_marca;
                this.marca      = marca;

	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVentaMarca', {
                    'from_date' : this.from_date,
                    'till_date' : this.till_date,
                    'id_marca'  : this.id_marca,
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    output.forEach((row) => {
                        var found       = this.venta.filter(obj => obj.id_producto+"" == row.id_producto+"")[0];
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe) : 0;

                        if(found == undefined){
                            var new_obj = {
                                'id_producto'       : row.id_producto,
                                'nombre'            : row.nombre,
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

            getVentaMarcaDetalle : function(id_producto){
                Global.$emit('getVentaMarcaDetalle', this.from_date, this.till_date, this.id_marca, id_producto);
            },

            goback : function(){
                Global.$emit('getVentaPorMarca');
            }
        },
    }
</script>        


