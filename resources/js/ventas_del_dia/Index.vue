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
                full-width
                width="290px"
            >
                <template v-slot:activator="{ on }">
                    <v-text-field
                        :value="formattedDate(date)"
                        label="Fecha Inicial"
                        prepend-icon="event"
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
                <th class="text-left">Fecha</th>
                <th class="text-left">Tipo</th>
                <th class="text-left">Productos</th>
                <th class="text-right">Importe</th>

            </tr>
        </thead>
        <tbody>
            <tr v-for="item in venta" :key="item.id_venta">
                <td>{{ item.venta_fecha }}</td>
                <td>{{ item.abono_tipo }}</td>
                <td>
                    <v-row dense v-for="item2 in item.productoList" :key="item.id_venta_cargo">
                        <v-col cols="12" sm="10" md="10">
                            {{item2.nombre}}
                            <br>
                            <div class="marca_producto">de {{item2.marca}}</div>
                        </v-col>
                        <v-col cols="12" sm="2" md="2" class="text-right">
                            ${{item2.importe}} 
                        </v-col>
                    </v-row>
                </td>
                <td class="text-right">${{ item.abono_importe | number_format }}</td>
            </tr>
        </tbody>
  </v-simple-table>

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
                                id_venta        : row.id_venta,
                                venta_fecha     : row.venta_fecha,
                                abono_tipo      : row.abono_tipo,
                                abono_importe   : row.abono_importe,
                                productoList    : response.data.filter(obj => obj.id_venta+'' === row.id_venta+'')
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

        },
    }
</script>        

<style scoped>
    .marca_producto{
        color: rgba(0,0,0,.54); 
        font-size: 11px;
        line-height: 11px;
    }
</style>
