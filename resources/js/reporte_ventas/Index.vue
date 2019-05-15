<template>
<div>

<!--
/* ====================================================================== *
        VER VENTA DE TODAS LAS MARCAS
 * ====================================================================== */
-->    

	<div v-show="all_marcas">
		<h1>Reporte de Ventas</h1>

    	<br>
        
        <!--
        <v-layout row wrap>
            <v-flex xs12 sm6 md4>
                <v-dialog
                    v-model="from_date_dialog"
                    lazy
                    full-width
                    width="290px"
                >
                    <template v-slot:activator="{ on }">
                        <v-text-field
                            v-model="from_date"
                            label="Fecha Inicial"
                            prepend-icon="event"
                            readonly
                            v-on="on"
                        ></v-text-field>
                    </template>
                    <v-date-picker v-model="from_date" @input="from_date_dialog = false" :show-current="false"></v-date-picker>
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
                            v-model="till_date"
                            label="Fecha Final"
                            prepend-icon="event"
                            readonly
                            v-on="on"
                        ></v-text-field>
                    </template>
                    <v-date-picker v-model="till_date" @input="till_date_dialog = false" :show-current="false"></v-date-picker>
                </v-dialog>
            </v-flex>
        </v-layout>
        -->
	
		<v-data-table 
	         :headers="[
	            { text: 'Marca', value: 'marca' },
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
	                <a @click="generateVentaMarca(props.item.id_marca, props.item.marca)">{{ props.item.marca }}</a>
	            </td>
	            <td class="text-xs-right">{{ props.item.cantidad }}</td>
	            <td class="text-xs-right">${{ props.item.importe }}</td>
	        </template>
	        <template v-slot:footer>
	            <td colspan="2">
	                <strong>TOTAL</strong>
	            </td>
	            <td class="text-xs-right">${{total_venta}}</td>
	        </template>
	    </v-data-table>

	</div>  

<!--
/* ====================================================================== *
        VER VENTA POR MARCA
 * ====================================================================== */
-->     
	
	<div v-show="single_marca">
		<h1>{{nombreMarca}}</h1>

		<br>

		<v-btn color="info" class="ma-0 mb-2" @click="goback()">Regresar</v-btn>

		<v-data-table 
	         :headers="[
	            { text: 'Producto', value: 'producto' },
	            { text: 'Cantidad', value: 'cantidad', align: 'right' },
	            { text: 'Importe', value: 'importe', align: 'right' },
	        ]"
	        :items="ventamarca" 
	        :pagination.sync="pagination"
	        class="elevation-1" 
	        hide-actions
	    >
	        <template v-slot:items="props">
	            <td>
	                <a @click="generateVentamarcaDetalle(props.item.id_marca, props.item.id_producto)">
	                	{{ props.item.producto.nombre }}
	                </a>
	            </td>
	            <td class="text-xs-right">{{ props.item.cantidad }}</td>
	            <td class="text-xs-right">${{ props.item.importe }}</td>
	        </template>
	        <template v-slot:footer>
	            <td colspan="2">
	                <strong>TOTAL</strong>
	            </td>
	            <td class="text-xs-right">${{total_ventamarca}}</td>
	        </template>
	    </v-data-table>
	</div>

<!--
/* ====================================================================== *
        VER DETALLES DE VENTA DE UNA MARCA
 * ====================================================================== */
-->        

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
                    :items="ventamarca_detalle" 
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
                        <td>{{ props.item.fecha }}</td>
                        <td class="text-xs-right">${{ props.item.importe }}</td>
                    </template>
                    <template v-slot:footer>
                        <td colspan="3">
                            <strong>TOTAL</strong>
                        </td>
                        <td class="text-xs-right">${{total_ventamarca_detalle}}</td>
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

                from_date           : '',
                from_date_dialog    : false,
                till_date           : '',
                till_date_dialog    : false,

        		all_marcas 			: true,
        		single_marca 		: false,

        		/* venta de todas las marcas */

                ventaCargoList      : [],
                venta               : [],
                total_venta         : 0,

                /* Venta por marca */

                nombreMarca 		: '',
                ventamarca 			: [],
                total_ventamarca 	: 0,

                /* Detalles de la venta */

                dialog              		: false,
                ventamarca_detalle       	: [],
                total_ventamarca_detalle 	: 0,
            }
        },

        mounted() {
            this.getVentaCargoList();

            Global.$on('getVentaCargoList', () => {
                this.getVentaCargoList();
            });
        },

        methods: {
            getVentaCargoList : function(){
	            this.$root.block_ui();
	            axios.post('reporte_ventas/getVentaCargoList').then(response => {
                    this.ventaCargoList    = response.data;

                    this.generateVenta();                    
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

	    /* ====================================================================== *
		        VENTA DE TODAS LAS MARCAS
		 * ====================================================================== */

            generateVenta : function(){
                this.venta          = [];
                this.total_venta    = 0;
                this.ventaCargoList.forEach((row) => {
                    var check   = this.venta.filter((obj) => { return obj.id_marca+"" === row.producto.marca.id_marca+""; })[0];
                    var importe = row.naturaleza == 'A' ? parseFloat(row.importe*-1) : parseFloat(row.importe);

                    if(check !== undefined){
                        check.importe 	= check.importe + importe;
                        check.cantidad++;
                    }else{
                        this.venta.push({ 
                            id_marca    : row.producto.marca.id_marca,
                            marca       : row.producto.marca.marca,
                            importe     : importe,
                            cantidad 	: 1,
                        });
                    }

                    this.total_venta += importe;
                });
            },

        /* ====================================================================== *
		        VENTA DE UNA MARCA
		 * ====================================================================== */

		 	goback : function(){
		 		this.ventamarca     = [];

		 		this.single_marca 	= false;
                this.all_marcas 	= true;
		 	},

            generateVentaMarca : function(id_marca, marca){
            	this.nombreMarca 		= marca;
                this.ventamarca         = [];
                this.total_ventamarca   = 0;
                this.ventaCargoList.forEach((row) => {
                    if(row.producto.marca.id_marca == id_marca){
                    	var check   = this.ventamarca.filter((obj) => { return obj.id_producto+"" === row.id_producto+""; })[0];
                        var importe = row.naturaleza == 'A' ? parseFloat(row.importe*-1) : parseFloat(row.importe);

                        if(check !== undefined){
	                        check.importe 	= check.importe + importe;
	                        check.cantidad++;
	                    }else{
	                        this.ventamarca.push({
	                        	id_marca 	: row.producto.marca.id_marca,
	                        	id_producto : row.id_producto,
	                            producto    : row.producto,
	                            importe     : importe,
	                            cantidad 	: 1,
	                        });
	                    }

                        this.total_ventamarca += importe;
                    }
                });

                this.single_marca 	= true;
                this.all_marcas 	= false;
            },

        /* ====================================================================== *
		        DETALLE DE LA VENTA DE UNA MARCA
		 * ====================================================================== */

            generateVentamarcaDetalle : function(id_marca, id_producto){
                this.ventamarca_detalle          = [];
                this.total_ventamarca_detalle    = 0;
                this.ventaCargoList.forEach((row) => {
                    if(row.producto.marca.id_marca == id_marca && row.id_producto == id_producto){
                        var importe = row.naturaleza == 'A' ? parseFloat(row.importe*-1) : parseFloat(row.importe);

                        this.ventamarca_detalle.push({
                        	id_producto : row.id_producto,
                            producto    : row.producto,
                            importe     : importe,
                            cbarra 		: row.cbarra,
                            fecha 		: row.venta.fecha
                        });

                        this.total_ventamarca_detalle += importe;
                    }
                });

                this.dialog                 = true;
            },

        },
    }
</script>        


