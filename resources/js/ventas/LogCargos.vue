<template>
<div>

    <v-btn fab bottom right dark fixed @click.stop="getLogCargoList()">
        <v-icon>history</v-icon>
    </v-btn>

	<v-dialog v-model="dialog" width="900px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Productos escaneados sin vender</v-card-title>
            
            <v-container>
                <v-simple-table>
                    <thead>
                        <tr>
                            <th class="text-left">Código de Barra</th>
                            <th class="text-left">Nombre</th>
                            <th class="text-left">Descripción</th>
                            <th class="text-left">Precio</th>
                            <th class="text-left">Fecha</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in logCargoList" :key="item.id_log_cargo">
                            <td>{{ item.cbarra }}</td>
                            <td>{{ item.nombre }}</td>
                            <td>{{ item.descripcion }}</td>
                            <td class="text-no-wrap">${{ item.precio | number_format }}</td>
                            <td>{{ item.created_at }}</td>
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
            	dialog         : false,
                logCargoList   : [],
            }
        },

        mounted() {
            Global.$on('logCargos', () => {
            	this.getLogCargoList();
            });
        },

        methods: {
	        getLogCargoList : function(){
	            this.$root.block_ui();
	            axios.post('ventas/getLogCargoList').then(response => {
	                this.logCargoList 	    = response.data;
	                this.dialog            = true;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },
	    },
    }
</script>