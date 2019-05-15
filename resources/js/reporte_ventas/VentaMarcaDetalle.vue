<template>
<div>
	
	<v-dialog v-model="dialog" width="840px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Detalles</v-card-title>
            
            <v-container>
                <v-data-table 
                     :headers="[
                        { text: 'Producto', value: 'producto' },
                        { text: 'Código de Barra', value: 'cbarra' },
                        { text: 'Fecha', value: 'fecha' },
                        { text: 'Importe', value: 'importe', align: 'right' },
                    ]"
                    :items="venta" 
                    :pagination.sync="pagination"
                    hide-actions
                    flat
                >
                    <template v-slot:items="props">
                        <td>
                        	{{ props.item.producto.nombre }}
                        	<br>
                        	<small>{{ props.item.producto.descripcion }}</small>
                        </td>
                        <td>{{ props.item.cbarra }}</td>
                        <td>{{ props.item.venta.fecha }}</td>
                        <td class="text-xs-right">${{ props.item.importe }}</td>
                    </template>
                    <template v-slot:footer>
                        <td colspan="3">
                            <strong>TOTAL</strong>
                        </td>
                        <td class="text-xs-right">${{total_venta}}</td>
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
                total_venta         : 0,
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
                    this.venta          = response.data;                
                    this.total_venta    = 0;
                    
                    this.venta.forEach((row) => {
                        this.total_venta += parseFloat(row.importe);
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


