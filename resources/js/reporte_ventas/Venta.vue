<template>
<div>
	
	<v-data-table 
         :headers="[
            { text: 'Marca', value: 'marca' },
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
        <template v-slot:item.marca="{ item }">
            <a @click="getVentaMarca(item.id_marca, item.marca, item.comision_efectivo)">{{ item.marca }}</a>
        </template>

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

        <template v-slot:item.efectivo_tarjeta="{ item }">
            
            <v-tooltip top>
                <template v-slot:activator="{ on }">
                    <span v-on="on">
                        ${{ item.efectivo_tarjeta | number_format }}
                    </span>
                </template>
                <span>
                    Marca: {{ item.parte_marca | number_format }}
                    <br>
                    PD: {{ item.parte_pd | number_format }}
                </span>
            </v-tooltip>
            
        </template>

        <template v-slot:body.append>
            <tr>
                <td colspan="2">
                    <strong>TOTAL</strong>
                </td>
                <td class="text-right">${{ total_efectivo | number_format }}</td>
                <td class="text-right">${{ total_tarjeta | number_format }}</td>
                <td class="text-right">${{ total | number_format }}</td>
            </tr>
        </template>
    </v-data-table>

</div>
</template>

<script>
    export default {
        props: ['venta', 'total_tarjeta', 'total_efectivo', 'total'],

        data(){
            return {
            }
        },

        mounted() {
        },

        methods: {

            getVentaMarca : function(id_marca, marca, comision_efectivo){
                Global.$emit('goToVentaMarca', id_marca, marca, comision_efectivo);
            },

        },
    }
</script>        


