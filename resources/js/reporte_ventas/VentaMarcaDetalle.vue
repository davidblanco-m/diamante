<template>
<div>
	
	<v-dialog v-model="dialog" width="940px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Detalles</v-card-title>
            
            <v-container>

                 <v-simple-table>
                    <thead>
                        <tr>
                            <th class="text-left">Producto</th>
                            <th class="text-left">Código de Barra</th>
                            <th class="text-left">Fecha</th>
                            <th class="text-right">Precio</th>
                            <th class="text-right">Efectivo</th>
                            <th class="text-right">Tarjeta</th>
                            <th class="text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in venta" :key="item.id_venta" v-bind:class="[item.naturaleza=='A' ? 'red--text' : '']">
                            <td>
                                {{ item.nombre }}
                                <br>
                                <small>{{ item.descripcion }}</small>
                            </td>
                            <td>{{ item.cbarra }}</td>
                            <td>{{ item.fecha }}</td>
                            <td class="text-right">
                                <div>
                                    ${{ item.precio | number_format }} 
                                </div>
                                <small class="red--text" v-show="item.descuento>0">-${{ item.descuento | number_format }}</small>
                            </td>
                            <td class="text-right">
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <span v-on="on">
                                            ${{ item.efectivo95 | number_format }}
                                        </span>
                                    </template>
                                    <span>${{ item.efectivo | number_format }}</span>
                                </v-tooltip>
                            </td>
                            <td class="text-right">
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <span v-on="on">
                                            ${{ item.tarjeta95 | number_format }}
                                        </span>
                                    </template>
                                    <span>${{ item.tarjeta | number_format }}</span>
                                </v-tooltip>
                            </td>
                            <td class="text-right">${{ item.efectivo_tarjeta | number_format }}</td>
                        </tr>

                        <tr>
                            <td colspan="4">
                                <strong>TOTAL</strong>
                            </td>
                            <td class="text-right">${{ total_efectivo | number_format }}</td>
                            <td class="text-right">${{ total_tarjeta | number_format }}</td>
                            <td class="text-right">${{ total | number_format }}</td>
                        </tr>
                    </tbody>
                </v-simple-table>

            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text @click="insertCorte()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

</div>
</template>

<script>
    export default {
        data(){
            return {
                dialog              : false,
                
                venta               : [],
                total_tarjeta       : 0,
                total_efectivo      : 0,
                total               : 0,
            }
        },

        mounted() {
            Global.$on('getVentaMarcaDetalle', (from_date, till_date, tipo, comision_efectivo, id_producto) => {
                this.getVentaMarcaDetalle(from_date, till_date, tipo, comision_efectivo, id_producto);
            });
        },

        methods: {
            getVentaMarcaDetalle : function(from_date, till_date, tipo, comision_efectivo, id_producto){
	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVentaMarcaDetalle', {
                    'from_date'     : from_date,
                    'till_date'     : till_date,
                    'id_producto' 	: id_producto,
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    var efectivoPorcentaje  = 0.95;
                    var tarjetaPorcentaje   = 0.95;

                    if(tipo == 'sin_reduccion_efectivo'){
                        efectivoPorcentaje  = 1;
                    }
                    if(tipo == 'sin_reduccion_efectivo_tarjeta'){
                        efectivoPorcentaje  = 1;
                        tarjetaPorcentaje   = 1;   
                    }

                    if(comision_efectivo == false){ // si la marca no tiene comision en efectivo activado, entonces no aplica
                        efectivoPorcentaje  = 1;   
                    }
                    if(id_producto == null){ // no aplica en otras ventas
                        efectivoPorcentaje  = 1;      
                    }

                    output.forEach((row) => {
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe-row.descuento) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe-row.descuento) : 0;

                        tarjeta         = row.naturaleza == 'A' ? tarjeta*-1 : tarjeta;
                        efectivo        = row.naturaleza == 'A' ? efectivo*-1 : efectivo;

                        var new_obj = {
                            'id_producto'       : row.id_producto,
                            'nombre'            : row.nombre,
                            'descripcion'       : row.descripcion,
                            'cantidad'          : row.cantidad,
                            'fecha'             : row.fecha,
                            'cbarra'            : row.cbarra,
                            'precio'            : row.importe,
                            'descuento'         : row.descuento,
                            'naturaleza'        : row.naturaleza,
                            'tarjeta'           : tarjeta,
                            'tarjeta95'         : tarjeta * tarjetaPorcentaje,
                            'efectivo'          : efectivo,
                            'efectivo95'        : efectivo * efectivoPorcentaje,
                            'efectivo_tarjeta'  : (tarjeta * tarjetaPorcentaje) + (efectivo * efectivoPorcentaje)
                        };

                        this.venta.push(new_obj);
                    });
                    
                    this.total_efectivo   = 0;
                    this.total_tarjeta    = 0;
                    this.total            = 0;
                    this.venta.forEach((row) => {
                        this.total_efectivo   += parseFloat(row.efectivo95);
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


