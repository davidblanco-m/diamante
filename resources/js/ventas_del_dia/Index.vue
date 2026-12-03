<template>
<div>
  
	<h1>Ventas del Día</h1>

	<br>

<!--
/* ====================================================================== *
        CHOOSE DATES
 * ====================================================================== */
--> 
    
    <v-row>
        <v-col class="grow">
            <v-dialog
                v-model="date_dialog"
                width="290px"
            >
                <template v-slot:activator="{ on }">
                    <v-text-field
                        outlined
                        :value="formattedDate(date)"
                        label="Fecha Inicial"
                        readonly
                        v-on="on"
                        hide-details
                    ></v-text-field>
                </template>
                <v-date-picker v-model="date" @input="date_dialog = false; getVentaAbonoList()" :show-current="false" locale="es-mx"></v-date-picker>
            </v-dialog>
        </v-col>
    </v-row>

<!--
/* ====================================================================== *
        TABLE
 * ====================================================================== */
--> 

    <br>

	<v-simple-table>
        <thead>
            <tr>
                <th class="text-left">ID</th>
                <th class="text-left">Fecha</th>
                <th class="text-left">Tipo</th>
                <th class="text-right">Importe</th>
                <th class="text-left" style="min-width: 300px;">Productos</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in venta" :key="item.id_venta" v-bind:class="[item.id_venta_devuelta>0 ? 'red--text' : '']">
                <td>
                    {{item.id_venta}}
                </td>
                <td>
                    {{ item.venta_fecha }}
                    <br>
                    <div class="abono_descripcion">
                        {{ item.abono_descripcion }}
                    </div>
                </td>
                <td>
                    {{ item.abono_tipo }}
                    <br>
                    <div class="abono_descripcion" v-show="item.usuario_atencion != null">
                        Atención: {{item.usuario_atencion}}
                    </div>
                </td>
                <td class="text-right">
                    ${{ item.abono_importe | number_format }}
                </td>
                <td>
                    <v-row dense v-for="item2 in item.productoList" :key="item.id_venta_cargo" style="background: #f7f7f7; padding: 5px 10px;">
                        <v-col cols="12" sm="10" md="10">
                            {{item2.nombre}}
                            <br>
                            <div class="marca_producto" v-show="item2.cargo_tipo == 'producto'">[{{item2.cbarra}}] de {{item2.marca}}</div>
                            <div class="marca_producto" v-show="item2.cargo_tipo == 'otras_ventas'">{{item2.cargo_tipo}}</div>
                            <div class="marca_producto" v-show="item2.cargo_tipo == 'mensualidad' || item2.cargo_tipo == 'membresia'">{{item2.cargo_descripcion}}</div>
                        </v-col>
                        <v-col cols="12" sm="2" md="2" class="text-right">
                            ${{item2.importe}} 
                        </v-col>
                    </v-row>
                </td>
                <td class="text-right">
                    <v-btn x-small dark color="#25D366" class="mb-1" @click="$refs.enviarComprobante.open(item.id_venta)">
                        <v-icon x-small left>send</v-icon> Comprobante
                    </v-btn>
                    <div class="abono_descripcion mb-2" v-show="item.comprobantes_enviados > 0">
                        Enviado {{item.comprobantes_enviados}} {{item.comprobantes_enviados == 1 ? 'vez' : 'veces'}} a {{item.telefono_cliente}}
                    </div>
                    <v-btn class="boton_devolver" v-show="item.devuelta==0 && item.id_venta_devuelta==null && item.venta_tipo!='pagosymensualidad'" x-small dark @click="openDevolver(item.id_venta)">Devolver</v-btn>
                    <span v-show="item.id_venta_devuelta>0">Devolución de {{item.id_venta_devuelta}}</span>
                    <span v-show="item.devuelta==1">Ya fue devuelta</span>
                </td>
            </tr>
        </tbody>
  </v-simple-table>

<!--
/* ====================================================================== *
        CONFIRM DEVOLUCION
 * ====================================================================== */
--> 

    <v-dialog v-model="dialogDevolucion" width="340px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Devolución</v-card-title>
            
            <v-container>
                <v-text-field 
                    v-model="motivo_devolucion" 
                    label="Escribe un motivo de la devolución" 
                ></v-text-field>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="dialogDevolucion = false;">Cancelar</v-btn>
                <v-btn text @click="devolver()">Devolver</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <enviar-comprobante ref="enviarComprobante" @enviado="getVentaAbonoList()"></enviar-comprobante>

</div>
</template>

<script>
    export default {
        data(){
            return {

                /* from & till date */

                date           : moment().format("YYYY-MM-DD"),
                date_dialog    : false,

                /* vars */

                venta               : [],
                id_venta_devolucion : '',
                motivo_devolucion   : '',
                dialogDevolucion    : false,

            }
        },

        mounted() {
            this.getVentaAbonoList();
        },

        methods: {

            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            getVentaAbonoList : function(){
                this.$root.block_ui();
	            axios.post('ventas_del_dia/getVentaAbonoList', {
                    'date' : this.date,
                }).then(response => {

                    var output = [];
                    response.data.forEach((row) => {
                        var found = output.filter(obj => obj.id_venta+'' === row.id_venta+'')[0];

                        if(found === undefined){
                            output.push({
                                usuario_atencion    : row.usuario_atencion,
                                id_venta            : row.id_venta,
                                venta_fecha         : row.venta_fecha,
                                venta_tipo          : row.venta_tipo,
                                abono_tipo          : row.abono_tipo,
                                abono_descripcion   : row.abono_descripcion,
                                abono_importe       : row.abono_importe,
                                devuelta            : row.devuelta,
                                id_venta_devuelta   : row.id_venta_devuelta,
                                telefono_cliente    : row.telefono_cliente,
                                comprobantes_enviados : row.comprobantes_enviados,
                                productoList        : response.data.filter(obj => obj.id_venta+'' === row.id_venta+'')
                            })
                        }
                    });

                    this.venta = output;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            openDevolver : function(id_venta){
                this.id_venta_devolucion    = id_venta;
                this.dialogDevolucion       = true;
            },

            devolver : function(){
                if(this.motivo_devolucion == ''){
                    alert('Debes escribir el motivo de la devolución')
                    return false;
                }

                if(!confirm("¿Estás seguro?")){
                    return false;
                }

                this.$root.block_ui();
                axios.post('ventas_del_dia/devolver', {
                    'id_venta'  : this.id_venta_devolucion,
                    'motivo'    : this.motivo_devolucion
                }).then(response => {
                    if(response.data == ''){ // no errors
                        this.dialogDevolucion = false;
                        this.getVentaAbonoList();
                        this.$root.show_message('success', 'La venta fue devuelta correctamente');
                    }else{ // errors found :(
                        this.$root.show_message('error', response.data);
                    }
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

        },
    }
</script>        

<style scoped>
    .marca_producto,
    .abono_descripcion{
        color: rgba(0,0,0,.54); 
        font-size: 11px;
        line-height: 11px;
    }
</style>
