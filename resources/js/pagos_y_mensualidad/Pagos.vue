<template>
<div>
	
	<v-data-table 
        :headers="[
            { text: 'Producto', value: 'producto' },
            { text: 'Cantidad', value: 'cantidad', align: 'right' },
            /*{ text: 'Efectivo', value: 'efectivo', align: 'right' },*/
            /*{ text: 'Tarjeta', value: 'tarjeta', align: 'right' },*/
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
            <br>
            <small>{{ item.descripcion }}</small>
        </template>

        <!--
        <template v-slot:item.efectivo="{ item }">
            <v-tooltip top>
                <template v-slot:activator="{ on }">
                    <span v-on="on">
                        ${{ item.efectivo95 | number_format }}
                    </span>
                </template>
                <span>${{ item.efectivo | number_format }}</span>
            </v-tooltip>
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
        -->

        <template v-slot:item.efectivo_tarjeta="{ item }">
            ${{ item.efectivo_tarjeta | number_format }}
        </template>

        <template v-slot:body.append>
            <tr>
                <td colspan="2">
                    <strong>TOTAL</strong>
                </td>
                <!--
                <td class="text-right">${{ total_efectivo | number_format }}</td>
                <td class="text-right">${{ total_tarjeta | number_format }}</td>
                -->
                <td class="text-right">
                    <v-tooltip top>
                        <template v-slot:activator="{ on }">
                            <span v-on="on">
                                ${{ total | number_format }}
                            </span>
                        </template>
                        <span>
                            Marca: {{ total_parte_marca | number_format }}
                            <br>
                            PD: {{ total_parte_pd | number_format }}
                        </span>
                    </v-tooltip>
                </td>
            </tr>
        </template>
    </v-data-table>
    
    <venta-marca-detalle></venta-marca-detalle>

    <div v-show="venta.length > 0">
        <!--<v-btn color="info" @click="enviar_venta()" small class="float-left">Enviar venta</v-btn>-->

        <div class="text-right mt-5" v-show="pago_marca == ''">
            <v-btn color="success" @click="pagar()" small>Pagar</v-btn>
        </div>

        <div class="text-right mt-5" v-show="pago_marca != ''">
            <v-icon left dark color="success" class="ma-0">check_circle</v-icon> Pagado el {{pago_marca.created_at}}
            
            <v-btn color="info" @click="enviar_comprobante()" small class="float-left">Enviar Comprobante</v-btn>
        </div>
    </div>

</div>
</template>

<script>
    export default {
        data(){
            return {
                currentMarca            : '',
                currentPago             : '',

                pago_marca              : '',
                venta                   : [],
                total_tarjeta           : 0,
                total_efectivo          : 0,
                total                   : 0,
                total_parte_marca       : 0,
                total_parte_pd          : 0,
            }
        },

        mounted() {
            Global.$on('getPagoMarca', (marca, pago) => {
            	this.currentMarca 	= marca;
            	this.currentPago 	= pago;
            	
                this.getPagoMarca();
            });
        },

        methods: {
            formattedDateWithoutYear : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM') : '';
            },

            getPagoMarca : function(){
                if(this.currentMarca=='' || this.currentMarca==null){
                    return;
                }

                this.$root.block_ui();
                axios.post('pagos_y_mensualidad/getPagoMarca',{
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
                axios.post('pagos_y_mensualidad/getVenta', {
                    'from_date' : this.currentPago.fecha_inicial,
                    'till_date' : this.currentPago.fecha_final,
                    'id_marca'  : this.currentMarca.id_marca,
                }).then(response => {
                    var output          = response.data;                
                    this.venta          = [];

                    var efectivoPorcentaje  = 0.95;
                    var tarjetaPorcentaje   = 0.95;

                    if(this.currentMarca.comision_efectivo == false){
                        efectivoPorcentaje  = 1;
                    }

                    output.forEach((row) => {
                        var found       = this.venta.filter(obj => obj.id_producto+"" == row.id_producto+"")[0];
                        var tarjeta     = row.tarjeta ? parseFloat(row.importe) : 0;
                        var efectivo    = !row.tarjeta ? parseFloat(row.importe) : 0;

                        var cantidad    = parseFloat(row.cantidad);

                        if(found == undefined){
                            var new_obj = {
                                'id_producto'       : row.id_producto,
                                'nombre'            : row.nombre,
                                'descripcion'       : row.descripcion,
                                'cantidad'          : cantidad,
                                'tarjeta'           : tarjeta,
                                'tarjeta95'         : tarjeta * tarjetaPorcentaje,
                                'efectivo'          : efectivo,
                                'efectivo95'        : efectivo * efectivoPorcentaje,
                                'efectivo_tarjeta'  : (tarjeta * tarjetaPorcentaje) + (efectivo * efectivoPorcentaje)
                            };

                            this.venta.push(new_obj);
                        }else{
                            found.cantidad          += cantidad;
                            found.tarjeta           += tarjeta;
                            found.tarjeta95         += tarjeta * tarjetaPorcentaje;
                            found.efectivo          += efectivo;
                            found.efectivo95        += efectivo * efectivoPorcentaje;
                            found.efectivo_tarjeta  += (tarjeta * tarjetaPorcentaje) + (efectivo * efectivoPorcentaje);
                        }
                    });

                    this.total_efectivo     = 0;
                    this.total_tarjeta      = 0;
                    this.total              = 0;
                    this.venta.forEach((row) => {
                        this.total_efectivo   += parseFloat(row.efectivo95);
                        this.total_tarjeta    += parseFloat(row.tarjeta95);
                        this.total            += parseFloat(row.efectivo_tarjeta);
                    });

                    this.total_parte_marca         = this.total;
                    this.total_parte_pd            = 0;
                    if(this.currentMarca.plan == 'porcentaje'){
                        this.total_parte_marca     = ( this.total * (100-parseFloat(this.currentMarca.mensualidad)) ) / 100;
                        this.total_parte_pd        = ( this.total * parseFloat(this.currentMarca.mensualidad) ) / 100;
                    }
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getVentaMarcaDetalle : function(id_producto){
                Global.$emit('getVentaMarcaDetalle', this.currentPago.fecha_inicial, this.currentPago.fecha_final, this.currentMarca.id_marca, this.currentMarca.comision_efectivo, id_producto);
            },

            pagar : function(){
                if(confirm("¿Estás seguro?")){

                    var pago_marca   = {
                        id_pago     : this.currentPago.id_pago,
                        id_marca    : this.currentMarca.id_marca,
                        efectivo    : this.total_efectivo,
                        tarjeta     : this.total_tarjeta,
                        total       : this.total_parte_marca,
                    };

                    this.$root.block_ui();
                    axios.post('pagos_y_mensualidad/pagar',{
                        pago_marca   : pago_marca,
                    }).then(response => {
                        if(response.data == ''){ // no errors
                            this.$root.show_message('success', 'Se guardó el pago correctamente');

                            Global.$emit('getMarcaResumen', this.currentMarca);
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

            enviar_venta : function(){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var responsable = this.pago_marca.marca.nombre_responsable;
                var celular     = this.pago_marca.marca.celular_pais + this.pago_marca.marca.celular;
                var finicial    = this.formattedDateWithoutYear(this.pago_marca.pago.fecha_inicial);
                var ffinal      = Vue.filter('date_format')(this.pago_marca.pago.fecha_final);
                var total       = Vue.filter('number_format')(this.pago_marca.total);
                var productos   = "";

                this.venta.forEach(function(row){
                    productos   += "```"+row.nombre+" ("+row.cantidad+")``` *$"+( Vue.filter('number_format')(row.efectivo_tarjeta) )+"* \n";
                });

                var texto       =   "En la quincena del *"+finicial+"* al *"+ffinal+"* vendiste un total de *$"+total+"*\n\n"+
                                    "Estos fueron los productos vendidos: \n"+productos;

                console.log(texto); // ordernar del que tenga mayor venta al menor, quitar productos que esten en 0 (osea que se devolvieron)

                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            },

            enviar_comprobante : function(){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var responsable = this.pago_marca.marca.nombre_responsable;
                var celular     = this.pago_marca.marca.celular_pais + this.pago_marca.marca.celular;
                var finicial    = this.formattedDateWithoutYear(this.pago_marca.pago.fecha_inicial);
                var ffinal      = Vue.filter('date_format')(this.pago_marca.pago.fecha_final);
                var total       = Vue.filter('number_format')(this.pago_marca.total);
                var fentregado  = Vue.filter('datetime_format')(this.pago_marca.created_at);

                var texto       = "Hola "+responsable+"!\n\n La quincena del *"+finicial+"* al *"+ffinal+"* vendiste un total de *$"+total+"*\n\n El cual te fue entregado el *"+fentregado+"* \n\n ¡Nos alegra que seas parte de nuestro equipo! \n\n _Este es un comprobante de pago_ ";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            }

        },
    }
</script>    