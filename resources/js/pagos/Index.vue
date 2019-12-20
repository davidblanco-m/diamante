<template>
<div>

    <h1>Pagos</h1>

    <br>

    <pago></pago>

<!-- 
/* ====================================================================== *
        MARCA LIST
 * ====================================================================== */
-->
    
    <v-alert :value="true" color="info" icon="info" outlined v-if="currentPago=='' || currentPago==null">
        No se ha capturado ninguna fecha de pago
    </v-alert>

    <div v-if="currentPago!='' && currentPago!=null">

        <v-row>
            <v-col class="grow">
                <v-combobox 
                    outlined
                    hide-details
                    v-model="currentMarca" 
                    :items="marcaList" 
                    item-text="marca" 
                    label="Marca" 
                    @change="getPagoMarca()"
                >
                </v-combobox>
            </v-col>

            <v-col class="grow">
                <v-combobox 
                    outlined
                    hide-details
                    v-model="currentPago" 
                    :items="pagoList" 
                    item-text="descripcion" 
                    label="Pago" 
                    @change="getPagoMarca()"
                >
                </v-combobox>
            </v-col>
        </v-row>

        <br>

        <v-alert :value="true" color="info" icon="info" outlined v-if="currentMarca=='' || currentMarca==null">
            Selecciona una marca
        </v-alert>

    </div>

<!--
/* ====================================================================== *
        VENTA
 * ====================================================================== */
--> 
    
    <div v-if="currentPago!='' && currentPago!=null && currentMarca!='' && currentMarca!=null">
    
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
                ${{ item.efectivo | number_format }}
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
                <td colspan="2">
                    <strong>TOTAL</strong>
                </td>
                <td class="text-right">${{ total_efectivo | number_format }}</td>
                <td class="text-right">${{ total_tarjeta | number_format }}</td>
                <td class="text-right">${{ total | number_format }}</td>
            </template>
        </v-data-table>
        
        <venta-marca-detalle></venta-marca-detalle>

        <div v-show="venta.length > 0">
            <div class="text-right mt-5" v-show="pago_marca == ''">
                <v-btn color="success" @click="pagar()" small>Pagar</v-btn>
            </div>

            <div class="text-right mt-5" v-show="pago_marca != ''">
                <v-icon left dark color="success" class="ma-0">check_circle</v-icon> Pagado el {{pago_marca.created_at}}
                
                <v-btn color="info" @click="enviar_comprobante()" small class="float-left">Enviar Comprobante</v-btn>
            </div>
        </div>

    </div>

</div>
</template>

<script>
    export default {
        data(){
            return {
                default_id_marca        : '',
                currentMarca            : '',
                marcaList               : [],
                currentPago             : '',
                pagoList                : [],

                pago_marca              : '',
                venta                   : [],
                total_tarjeta           : 0,
                total_efectivo          : 0,
                total                   : 0,
            }
        },

        mounted() {
            this.getData();

            Global.$on('getData', () => {
                this.getData();
            });

            var url                 = new URL(window.location.href);
            this.default_id_marca   = url.searchParams.get("marca");
        },

        methods: {
            formattedDateWithoutYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM') : '';
            },

            getData : function(){
                this.$root.block_ui();
                axios.post('pagos/getData').then(response => {
                    this.marcaList      = response.data['marcaList'];
                    this.pagoList       = response.data['pagoList'];

                    if(this.pagoList.length > 0){
                        this.currentPago = this.pagoList[0];
                    }

                    if(this.default_id_marca != ''){ // set default
                        var found               = this.marcaList.filter((obj) => { return obj.id_marca+'' === this.default_id_marca+''; })[0];
                        this.currentMarca       = found !== undefined ? found : '';
                        this.default_id_marca   = '';
                    }

                    this.getPagoMarca();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getPagoMarca : function(){
                if(this.currentMarca=='' || this.currentMarca==null){
                    return;
                }

                this.$root.block_ui();
                axios.post('pagos/getPagoMarca',{
                    id_pago     : this.currentPago.id_pago,
                    id_marca   : this.currentMarca.id_marca,
                }).then(response => {
                    this.pago_marca = response.data;
                    this.getVenta();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getVenta : function(){
                this.$root.block_ui();
                axios.post('pagos/getVenta', {
                    'from_date' : this.currentPago.fecha_inicial,
                    'till_date' : this.currentPago.fecha_final,
                    'id_marca'  : this.currentMarca.id_marca,
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    output.forEach((row) => {
                        var found       = this.venta.filter(obj => obj.id_producto+"" == row.id_producto+"")[0];
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe) : 0;

                        var cantidad    = parseFloat(row.cantidad);

                        if(found == undefined){
                            var new_obj = {
                                'id_producto'       : row.id_producto,
                                'nombre'            : row.nombre,
                                'cantidad'          : cantidad,
                                'tarjeta'           : tarjeta,
                                'tarjeta95'         : tarjeta * 0.95,
                                'efectivo'          : efectivo,
                                'efectivo_tarjeta'  : (tarjeta * 0.95) + efectivo
                            };

                            this.venta.push(new_obj);
                        }else{
                            found.cantidad          += cantidad;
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
                Global.$emit('getVentaMarcaDetalle', this.currentPago.fecha_inicial, this.currentPago.fecha_final, this.currentMarca.id_marca, id_producto);
            },

            pagar : function(){
                if(confirm("¿Estás seguro?")){

                    var pago_marca   = {
                        id_pago     : this.currentPago.id_pago,
                        id_marca    : this.currentMarca.id_marca,
                        efectivo    : this.total_efectivo,
                        tarjeta     : this.total_tarjeta,
                        total       : this.total,
                    };

                    this.$root.block_ui();
                    axios.post('pagos/pagar',{
                        pago_marca   : pago_marca,
                    }).then(response => {
                        if(response.data == ''){ // no errors
                            this.$root.show_message('success', 'Se guardó el pago correctamente');
                        }else{ // errors found :(
                            this.$root.show_message('error', response.data);
                        }

                        this.getPagoMarca();
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops! Algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });

                }
            },

            enviar_comprobante : function(){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var responsable = this.pago_marca.marca.nombre_responsable;
                var celular     = this.pago_marca.marca.celular;
                var finicial    = this.formattedDateWithoutYear(this.pago_marca.pago.fecha_inicial);
                var ffinal      = Vue.filter('date_format')(this.pago_marca.pago.fecha_final);
                var total       = Vue.filter('number_format')(this.pago_marca.total);
                var fentregado  = Vue.filter('datetime_format')(this.pago_marca.created_at);

                var texto       = "Hola "+responsable+"!\n\n La quincena del *"+finicial+"* al *"+ffinal+"* vendiste un total de *$"+total+"*\n\n El cual te fue entregado el *"+fentregado+"* \n\n ¡Nos alegra que seas parte de nuestro equipo! \n\n _Este es un comprobante de pago_ ";
                window.open(WhatsAppUrl+"?phone=+52"+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            }

        },
    }
</script>