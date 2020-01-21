<template>
<div>

    <h1>Corte</h1>

    <br>
	
	<v-alert :value="true" color="info" icon="info" outlined v-show="currentCorte=='' || currentCorte==null">
        No tienes un corte abierto
    </v-alert>

    <abrir-corte v-show="currentCorte=='' || currentCorte==null"></abrir-corte>
    <cerrar-corte v-show="currentCorte!='' && currentCorte!=null"></cerrar-corte>

<!--
/* ====================================================================== *
        CORTE
 * ====================================================================== */
-->    

    <v-alert :value="true" color="success" icon="check_circle" outlined v-if="currentCorte!='' && currentCorte!=null">
        <v-row no-gutters>
            <v-col class="grow">
                Corte {{currentCorte.id_corte}}
            </v-col>
            <v-col class="shrink text-no-wrap">
                Fecha Apertura: {{currentCorte.fecha_abrir}}
            </v-col>
        </v-row>
    </v-alert>
    
    <v-container grid-list-xl pa-0 v-show="currentCorte!='' && currentCorte!=null">
        <v-row>
            <v-col cols="12" sm="12" md="6" class="ventas_por_marca">

            <!--
            /* ====================================================================== *
                    VENTA
             * ====================================================================== */
            -->

                <v-toolbar dark flat>
                    <v-toolbar-title>Venta</v-toolbar-title>
                </v-toolbar>

                <v-simple-table class="elevation-1">
                    <thead>
                        <tr>
                            <th class="text-left" style="width: 100%;">Marca</th>
                            <th class="text-left">Importe</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="2" v-show="venta.length == 0" class="text-center">No se encontraron registros</td>
                        </tr>
                        <tr v-for="item in venta" :key="item.marca">
                            <td>
                                <a @click="generateVentaDetalle(item.id_marca)">{{ item.marca }}</a>
                            </td>
                            <td class="text-right">${{ item.importe - item.descuento }}</td>
                        </tr>
                        <tr>
                            <td>
                                <strong>TOTAL</strong>
                            </td>
                            <td class="text-right">${{total_venta}}</td>
                        </tr>
                    </tbody>
                </v-simple-table>

            </v-col>
            <v-col cols="12" sm="12" md="6">

            <!--
            /* ====================================================================== *
                    DINERO
             * ====================================================================== */
            -->

                <v-toolbar dark flat>
                    <v-toolbar-title>Dinero</v-toolbar-title>
                </v-toolbar>

                <v-simple-table class="elevation-1">
                    <thead>
                        <tr>
                            <th class="text-left" style="width: 100%;">Tipo</th>
                            <th class="text-left">Importe</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="2" v-show="dinero.length == 0" class="text-center">No se encontraron registros</td>
                        </tr>
                        <tr v-for="item in dinero" :key="item.marca">
                            <td>{{ item.tipo }}</td>
                            <td class="text-right">${{ item.importe }}</td>
                        </tr>
                        <tr>
                            <td>
                                <strong>TOTAL</strong>
                            </td>
                            <td class="text-right">${{total_dinero}}</td>
                        </tr>
                    </tbody>
                </v-simple-table>

                <contar-dinero :dinero="dinero"></contar-dinero>

            </v-col>
        </v-row>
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

                <v-simple-table>
                    <thead>
                        <tr>
                            <th class="text-left">Producto</th>
                            <th class="text-left">Código de Barras</th>
                            <th class="text-left">Fecha</th>
                            <th class="text-right">Importe</th>
                            <th class="text-right">Descuento</th>
                            <th class="text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="2" v-show="venta_detalle.length == 0" class="text-center">No se encontraron registros</td>
                        </tr>
                        <tr v-for="item in venta_detalle" :key="item.marca" v-bind:class="[item.naturaleza=='A' ? 'red--text' : '']">
                            <td>
                                {{ item.nombre }}
                                <br>
                                <small>{{ item.descripcion }}</small>
                            </td>
                            <td>{{ item.cbarra }}</td>
                            <td>{{ item.fecha }}</td>
                            <td class="text-right">${{ item.importe }}</td>
                            <td class="text-right">-${{ item.descuento }}</td>
                            <td class="text-right">${{ item.importe-item.descuento }}</td>
                        </tr>
                        <tr>
                            <td colspan="5">
                                <strong>TOTAL</strong>
                            </td>
                            <td class="text-right">${{total_venta_detalle}}</td>
                        </tr>
                    </tbody>
                </v-simple-table>
            
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialog = false;">Cerrar</v-btn>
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

                this.venta.sort((a,b) => { return (b.importe-b.descuento) - (a.importe-a.descuento); });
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
                            nombre      : row.nombre,
                            descripcion : row.descripcion,
                            naturaleza  : row.naturaleza,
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


