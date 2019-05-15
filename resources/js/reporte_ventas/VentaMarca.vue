<template>
<div>
	
	<h1>{{marca}}</h1>

	<br>

	<v-btn color="info" class="ma-0 mb-2" @click="goback()">Regresar</v-btn>

	<v-data-table 
         :headers="[
            { text: 'Producto', value: 'producto' },
            { text: 'Cantidad', value: 'cantidad', align: 'right' },
            { text: 'Importe', value: 'importe', align: 'right' },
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
            <td class="text-xs-right">${{ props.item.importe | number_format }}</td>
        </template>
        <template v-slot:footer>
            <td colspan="2">
                <strong>TOTAL</strong>
            </td>
            <td class="text-xs-right">${{ total_venta | number_format }}</td>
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
                total_venta         : 0,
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
                    this.venta          = response.data;                

                    this.total_venta    = 0;
                    this.venta.forEach((row) => {
                        this.total_venta += parseFloat(row.importe);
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


