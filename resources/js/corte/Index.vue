<template>
<div>

    <h1>Corte</h1>

    <br>
	
	<v-alert :value="true" color="info" icon="info" outline v-show="currentCorte=='' || currentCorte==null">
        No tienes un corte abierto
    </v-alert>

    <abrir-corte v-show="currentCorte=='' || currentCorte==null"></abrir-corte>
    <cerrar-corte v-show="currentCorte!='' && currentCorte!=null"></cerrar-corte>

<!--
/* ====================================================================== *
        CORTE
 * ====================================================================== */
-->    

    <v-alert :value="true" color="success" icon="check_circle" outline v-if="currentCorte!='' && currentCorte!=null">
        <v-layout row wrap>
            <v-flex xs12 sm6>
                Corte {{currentCorte.id_corte}}
            </v-flex>
            <v-flex xs12 sm6 class="text-xs-right">
                Fecha Apertura: {{currentCorte.fecha_abrir}}
            </v-flex>
        </v-layout>
    </v-alert>
    
    <br>

    <v-container fluid grid-list-xl pa-0 v-show="currentCorte!='' && currentCorte!=null">
        <v-layout row wrap>
            <v-flex xs12 sm6>

            <!--
            /* ====================================================================== *
                    VENTA
             * ====================================================================== */
            -->

                <v-toolbar dark flat>
                    <v-toolbar-title>Venta</v-toolbar-title>
                </v-toolbar>

                 <v-data-table 
                     :headers="[
                        { text: 'Marca', value: 'marca' },
                        { text: 'Importe', value: 'importe', align: 'right' },
                    ]"
                    :items="venta" 
                    class="elevation-1" 
                    hide-actions
                >
                    <template v-slot:items="props">
                        <td>
                            <a @click="generateVentaDetalle(props.item.id_marca)">{{ props.item.marca }}</a>
                        </td>
                        <td class="text-xs-right">${{ props.item.importe - props.item.descuento }}</td>
                    </template>
                    <template v-slot:footer>
                        <td>
                            <strong>TOTAL</strong>
                        </td>
                        <td class="text-xs-right">${{total_venta}}</td>
                    </template>
                </v-data-table>

            </v-flex>
            <v-flex xs12 sm6>

            <!--
            /* ====================================================================== *
                    DINERO
             * ====================================================================== */
            -->

                <v-toolbar dark flat>
                    <v-toolbar-title>Dinero</v-toolbar-title>
                </v-toolbar>

                 <v-data-table 
                     :headers="[
                        { text: 'Tipo', value: 'marca' },
                        { text: 'Importe', value: 'importe', align: 'right' },
                    ]"
                    :items="dinero" 
                    class="elevation-1" 
                    hide-actions
                >
                    <template v-slot:items="props">
                        <td>{{ props.item.tipo }}</td>
                        <td class="text-xs-right">${{ props.item.importe }}</td>
                    </template>
                    <template v-slot:footer>
                        <td>
                            <strong>TOTAL</strong>
                        </td>
                        <td class="text-xs-right">${{total_dinero}}</td>
                    </template>
                </v-data-table>

            </v-flex>
        </v-layout>
    </v-container>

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
                        { text: 'Código de Barras', value: 'cbarra' },
                        { text: 'Fecha', value: 'fecha' },
                        { text: 'Importe', value: 'importe', align: 'right' },
                        { text: 'Descuento', value: 'descuento', align: 'right' },
                        { text: 'Total', value: 'total', align: 'right' },
                    ]"
                    :items="venta_detalle" 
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
                        <td class="text-xs-right">-${{ props.item.descuento }}</td>
                        <td class="text-xs-right">${{ props.item.importe-props.item.descuento }}</td>
                    </template>
                    <template v-slot:footer>
                        <td colspan="5">
                            <strong>TOTAL</strong>
                        </td>
                        <td class="text-xs-right">${{total_venta_detalle}}</td>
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
                currentCorte        : {},
                ventaCargoList      : [],
                ventaAbonoList      : [],
                venta               : [],
                total_venta         : 0,
                dinero              : [],
                total_dinero        : 0,

                /* Detalles de la venta */

                dialog              : false,
                venta_detalle       : [],
                total_venta_detalle : 0,
            }
        },

        mounted() {
            this.getCorte();

            Global.$on('getCorte', () => {
                this.getCorte();
            });
        },

        methods: {
            getCorte : function(){
	            this.$root.block_ui();
	            axios.post('corte/getData').then(response => {
	                this.currentCorte      = response.data.corte;
                    this.ventaCargoList    = response.data.ventaCargoList;
                    this.ventaAbonoList    = response.data.ventaAbonoList;

                    if(this.currentCorte!='' && this.currentCorte!=null){
                        this.generateVenta();
                        this.generateDinero();
                    }
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            generateVenta : function(){
                this.venta          = [];
                this.total_venta    = 0;
                this.ventaCargoList.forEach((row) => {
                    var check       = this.venta.filter((obj) => { return obj.id_marca+"" === row.producto.marca.id_marca+""; })[0];
                    var importe     = row.naturaleza == 'A' ? parseFloat(row.importe*-1) : parseFloat(row.importe);
                    var descuento   = row.naturaleza == 'A' ? parseFloat(row.descuento*-1) : parseFloat(row.descuento);

                    if(check !== undefined){
                        check.importe   = check.importe + importe;
                        check.descuento = check.descuento + descuento;
                    }else{
                        this.venta.push({ 
                            id_marca    : row.producto.marca.id_marca,
                            marca       : row.producto.marca.marca,
                            importe     : importe,
                            descuento   : descuento
                        });
                    }

                    this.total_venta += (importe-descuento);
                });
            },

            generateDinero : function(){
                this.dinero          = [];
                var dinero_inicial   = parseFloat( this.currentCorte.cantidad_inicial=='' || this.currentCorte.cantidad_inicial==null ? 0 : this.currentCorte.cantidad_inicial );
                this.total_dinero    = dinero_inicial;

                this.dinero.push({ 
                    tipo        : 'dinero inicial',
                    importe     : dinero_inicial
                });

                this.ventaAbonoList.forEach((row) => {
                    var check   = this.dinero.filter((obj) => { return obj.tipo+"" === row.tipo+""; })[0];
                    var importe = row.naturaleza == 'C' ? parseFloat(row.importe*-1) : parseFloat(row.importe);

                    if(check !== undefined){
                        check.importe = check.importe + importe;
                    }else{
                        this.dinero.push({ 
                            tipo        : row.tipo,
                            importe     : importe
                        });
                    }

                    this.total_dinero += importe;
                });
            },

            generateVentaDetalle : function(id_marca){
                this.venta_detalle          = [];
                this.total_venta_detalle    = 0;
                this.ventaCargoList.forEach((row) => {
                    if(row.producto.marca.id_marca == id_marca){
                        var importe     = row.naturaleza == 'A' ? parseFloat(row.importe*-1) : parseFloat(row.importe);
                        var descuento   = row.naturaleza == 'A' ? parseFloat(row.descuento*-1) : parseFloat(row.descuento);

                        this.venta_detalle.push({
                            producto    : row.producto,
                            cbarra      : row.cbarra,
                            importe     : importe,
                            descuento   : descuento,
                            fecha       : row.venta.fecha
                        });

                        this.total_venta_detalle += (importe-descuento);
                    }
                });

                this.dialog                 = true;
            },

        },
    }
</script>        


