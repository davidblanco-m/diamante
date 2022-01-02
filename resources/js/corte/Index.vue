<template>
<div>

    <h1>Corte</h1>

    <br>

    <abrir-corte v-show="corteAbierto=='' || corteAbierto==null"></abrir-corte>
    <cerrar-corte></cerrar-corte>

<!--
/* ====================================================================== *
        CORTE
 * ====================================================================== */
-->    
    <v-row>
        <v-col rows="12" sm="2">
            <v-select 
                dense
                outlined
                hide-details
                v-model="currentCorte" 
                :items="corteList" 
                label="Corte" 
                @change="getData()"
                return-object
                item-text="id_corte" 
            >
            </v-select>
        </v-col>
        <v-col rows="12" sm="10">
            <v-alert class="pa-2 ma-0" :value="true" :color="currentCorte.fecha_cerrar!=null ? 'error' : 'success'" outlined v-if="currentCorte!='' && currentCorte!=null">
                <v-row no-gutters>
                    <v-col class="text-no-wrap">
                        Fecha Apertura: {{currentCorte.fecha_abrir}}
                    </v-col>
                     <v-col class="text-right text-no-wrap">
                        <div v-show="currentCorte.fecha_cerrar!=null">Fecha Cierre: {{currentCorte.fecha_cerrar}}</div>
                        <v-btn v-show="currentCorte.fecha_cerrar==null" outlined x-small class="error" dark @click="cerrarCorte()">Cerrar Corte</v-btn>
                    </v-col>
                </v-row>
            </v-alert>
        </v-col>
    </v-row>

    <v-row v-show="currentCorte!='' && currentCorte!=null">
        <v-col cols="12" sm="12" md="6">

        <!--
        /* ====================================================================== *
                VENTA
         * ====================================================================== */
        -->

            <v-toolbar dark flat>
                <v-toolbar-title>Marcas</v-toolbar-title>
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
                    <tr v-for="item in venta" :key="item.id_venta">
                        <td>
                            <a @click="generateVentaDetalle(item.tipo, item.id_marca)">
                                {{ item.tipo == 'producto' ? item.marca : item.tipo }}
                            </a>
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

         <!--
        /* ====================================================================== *
                ATENCION
         * ====================================================================== */
        -->

            <div v-show="pd_atencion.length > 0">
                <br>

                <v-toolbar dark flat>
                    <v-toolbar-title>Atención</v-toolbar-title>
                </v-toolbar>

                <v-simple-table class="elevation-1">
                    <thead>
                        <tr>
                            <th class="text-left" style="width: 100%;">Usuario</th>
                            <th class="text-left">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="2" v-show="pd_atencion.length == 0" class="text-center">No se encontraron registros</td>
                        </tr>
                        <tr v-for="item in pd_atencion" :key="item.id_usuario_atencion">
                            <td>
                                {{ item.usuario_atencion }}
                            </td>
                            <td class="text-right">
                                <v-tooltip top>
                                    <template v-slot:activator="{ on }">
                                        <span v-on="on">
                                            ${{ item.efectivo_tarjeta }}
                                        </span>
                                    </template>
                                    <span>
                                        <!--porcentaje: {{ item.efectivo_tarjeta_5 | number_format }}-->
                                    </span>
                                </v-tooltip>
                            </td>
                        </tr>
                    </tbody>
                </v-simple-table>

            </div>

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
                    <tr v-for="item in dinero" :key="item.id_venta">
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

            <br>

            <v-row dense>
                <v-col cols="12" sm="8" md="8" style="font-size: 18px;">
                    Corte: <strong>${{ efectivoCorte }}</strong>
                    &nbsp;&nbsp;
                    Rentas: <strong>${{ efectivoRentas }}</strong>
                </v-col>
                <v-col cols="12" sm="4" md="4">
                    <contar-dinero :dinero="dinero"></contar-dinero>
                </v-col>
            </v-row>

        </v-col>
    </v-row>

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
                corteList           : [],
                id_corte            : 0,
                corteAbierto        : {},
                currentCorte        : {},

                ventaCargoList      : [],
                ventaAbonoList      : [],

                venta               : [],
                total_venta         : 0,
                pd_atencion         : [],

                dinero              : [],
                total_dinero        : 0,

                efectivoCorte       : 0,
                efectivoRentas      : 0,

                /* Detalles de la venta */

                dialog              : false,
                venta_detalle       : [],
                total_venta_detalle : 0,
            }
        },

        mounted() {
            this.getInitData();

            Global.$on('getInitData', () => {
                this.getInitData();
            });

            Global.$on('getData', () => {
                this.getData();
            });
        },

        methods: {

        /* ====================================================================== *
                CORTE
         * ====================================================================== */    

            getInitData : function(){
                this.$root.block_ui();
                axios.post('corte/getInitData').then(response => {
                    this.corteAbierto      = response.data.corteAbierto;
                    this.currentCorte      = response.data.currentCorte;
                    this.corteList         = response.data.corteList;
                    
                    this.getData();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getData : function(){
                if(this.currentCorte == '') return;

	            this.$root.block_ui();
	            axios.post('corte/getData', {
                    'id_corte' : this.currentCorte.id_corte
                }).then(response => {
                    this.ventaCargoList    = response.data.ventaCargoList;
                    this.ventaAbonoList    = response.data.ventaAbonoList;

                    if(this.currentCorte!='' && this.currentCorte!=null){
                        this.generateVenta();
                        this.generateDinero();
                        this.generateEfectivo();
                    }
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            cerrarCorte : function(){
                Global.$emit('cerrarCorte', this.currentCorte.id_corte);
            },

        /* ====================================================================== *
                GENERAR VENTA
         * ====================================================================== */    

            generateVenta : function(){
                this.venta          = [];
                this.total_venta    = 0;
                this.pd_atencion    = [];
                this.ventaCargoList.forEach((row) => {
                    var check       = this.venta.filter((obj) => { 
                                        if(row.tipo == 'producto'){
                                            return obj.id_marca+"" === row.producto.marca.id_marca+""; 
                                        }else{
                                            return obj.tipo+"" === row.tipo+"";
                                        }
                                    })[0];
                    var importe     = row.naturaleza == 'A' ? parseFloat(row.importe*-1) : parseFloat(row.importe);
                    var descuento   = row.naturaleza == 'A' ? parseFloat(row.descuento*-1) : parseFloat(row.descuento);

                    if(check !== undefined){
                        check.importe   = check.importe + importe;
                        check.descuento = check.descuento + descuento;
                    }else{
                        this.venta.push({ 
                            id_marca    : row.tipo == 'producto' ? row.producto.marca.id_marca : null,
                            marca       : row.tipo == 'producto' ? row.producto.marca.marca : row.tipo,
                            tipo        : row.tipo,
                            importe     : importe,
                            descuento   : descuento
                        });
                    }

                    this.total_venta += (importe-descuento);

                    // atencion

                    if(row.producto != null && row.producto.marca.puntodiamante && row.venta.id_usuario_atencion != null){
                        var found = this.pd_atencion.filter(obj => obj.id_usuario_atencion+"" == row.venta.id_usuario_atencion+"")[0];
                        if(found == undefined){
                            var new_obj = {
                                'id_usuario_atencion'   : row.venta.id_usuario_atencion,
                                'usuario_atencion'      : row.venta.usuario_atencion.name,
                                'efectivo_tarjeta'      : parseFloat((importe-descuento)),
                                'efectivo_tarjeta_5'    : parseFloat((importe-descuento)) * .05,
                            };

                            this.pd_atencion.push(new_obj);
                        }else{
                            found.efectivo_tarjeta      += parseFloat((importe-descuento));
                            found.efectivo_tarjeta_5    += parseFloat((importe-descuento)) * .05;
                        }
                    }
                });

                this.venta.sort((a,b) => { return (b.importe-b.descuento) - (a.importe-a.descuento); });
                this.pd_atencion.sort((a,b) => { return (b.efectivo_tarjeta) - (a.efectivo_tarjeta); });
            },

        /* ====================================================================== *
                GENERATE EL DETALLE DE VENTAS
         * ====================================================================== */    

            generateVentaDetalle : function(tipo, id_marca){
                this.venta_detalle          = [];
                this.total_venta_detalle    = 0;
                this.ventaCargoList.forEach((row) => {
                    if( row.tipo===tipo && (row.producto==null ? null : row.producto.marca.id_marca) == id_marca){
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

        /* ====================================================================== *
                GENERATE DINERO
         * ====================================================================== */    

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

         /* ====================================================================== *
                GENERATE EFECTIVO CORTE Y RENTAS
         * ====================================================================== */   

            generateEfectivo : function(){
                this.efectivoCorte  = 0;
                this.efectivoRentas = 0;

                this.ventaAbonoList.forEach((row) => {
                    if(row.tipo == 'efectivo'){
                        var importe = row.naturaleza == 'C' ? parseFloat(row.importe*-1) : parseFloat(row.importe);
                        
                        if(row.venta.tipo == 'pagosymensualidad'){
                            this.efectivoRentas += importe;
                        }else{
                            this.efectivoCorte += importe;
                        }
                    }
                });
            },

        },
    }
</script>        


