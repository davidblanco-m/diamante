<template>
<div>
	
	<v-dialog v-model="dialog" width="940px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Detalles</v-card-title>
            
            <v-container>
                <v-data-table 
                     :headers="[
                        { text: 'Producto', value: 'producto' },
                        { text: 'Código de Barra', value: 'cbarra' },
                        { text: 'Fecha', value: 'fecha' },
                        { text: 'Precio', value: 'precio', align: 'right' },
                        { text: 'Efectivo', value: 'efectivo', align: 'right' },
                        { text: 'Tarjeta', value: 'tarjeta', align: 'right' },
                        { text: 'Total', value: 'efectivo_tarjeta', align: 'right' },
                    ]"
                    :items="venta" 
                    :pagination.sync="pagination"
                    hide-actions
                    flat
                >
                    <template v-slot:items="props">
                        <td>
                        	{{ props.item.nombre }}
                        	<br>
                        	<small>{{ props.item.descripcion }}</small>
                        </td>
                        <td>{{ props.item.cbarra }}</td>
                        <td>{{ props.item.fecha }}</td>
                        <td class="text-xs-right">
                            <div>
                                ${{ props.item.precio | number_format }} 
                            </div>
                            <small class="red--text" v-show="props.item.descuento>0">-${{ props.item.descuento | number_format }}</small>
                        </td>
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
                        <td colspan="4">
                            <strong>TOTAL</strong>
                        </td>
                        <td class="text-xs-right">${{ total_efectivo | number_format }}</td>
                        <td class="text-xs-right">${{ total_tarjeta | number_format }}</td>
                        <td class="text-xs-right">${{ total | number_format }}</td>
                    </template>
                </v-data-table>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="insertCorte()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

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

                dialog              : false,
                
                venta               : [],
                total_tarjeta       : 0,
                total_efectivo      : 0,
                total               : 0,
            }
        },

        mounted() {
            Global.$on('getVentaMarcaDetalle', (from_date, till_date, id_marca, id_producto) => {
                this.getVentaMarcaDetalle(from_date, till_date, id_marca, id_producto);
            });
        },

        methods: {
            getVentaMarcaDetalle : function(from_date, till_date, id_marca, id_producto){
	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVentaMarcaDetalle', {
                    'from_date'     : from_date,
                    'till_date'     : till_date,
                    'id_marca' 		: id_marca,
                    'id_producto' 	: id_producto,
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    output.forEach((row) => {
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe-row.descuento) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe-row.descuento) : 0;

                        var new_obj = {
                            'id_producto'       : row.id_producto,
                            'nombre'            : row.nombre,
                            'cantidad'          : row.cantidad,
                            'fecha'             : row.fecha,
                            'cbarra'            : row.cbarra,
                            'precio'            : row.importe,
                            'descuento'         : row.descuento,
                            'tarjeta'           : tarjeta,
                            'tarjeta95'         : tarjeta * 0.95,
                            'efectivo'          : efectivo,
                            'efectivo_tarjeta'  : (tarjeta * 0.95) + efectivo
                        };

                        this.venta.push(new_obj);
                    });
                    
                    this.total_efectivo   = 0;
                    this.total_tarjeta    = 0;
                    this.total            = 0;
                    this.venta.forEach((row) => {
                        this.total_efectivo   += parseFloat(row.efectivo);
                        this.total_tarjeta    += parseFloat(row.tarjeta95);
                        this.total            += parseFloat(row.efectivo_tarjeta);
                    });

                    this.dialog 		= true;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },
        },
    }
</script>        


