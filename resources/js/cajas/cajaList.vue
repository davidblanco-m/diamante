<template>
<div>
	
	<v-card>
        <v-card-title class="pa-0">

            <v-layout row wrap>
                <v-flex xs12 sm12 class="pa-2">
                    <v-select
                    	box
                    	hide-details
				      	:items="[
				        	{ value: 1, text: 'Activos' },
				        	{ value: 0, text: 'Inactivaos' },
				      	]"
				      	item-text="text"
				      	item-value="value"
				      	v-model="status"
				      	@change="getCajaList()"
				      	label="Estado"
				    ></v-select>
                </v-flex>
            </v-layout>

        </v-card-title>
	    <v-data-table
	        :headers="[
	            { text: 'Nombre', value: 'nombre' },
	            { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
	        ]"
	        :items="cajaList"
	        :rows-per-page-items="[50, 80, 100]"
	    >
	        <template v-slot:items="props">
	            <td>{{ props.item.nombre }}</td>
	            <td class="justify-center layout">
	                <button type="button" class="mr-0 ml-0 v-btn v-btn--icon theme--light" @click="editCaja(props.item.id_caja)">
	                    <div class="v-btn__content">
	                        <i aria-hidden="true" class="v-icon material-icons theme--light" style="font-size: 16px;">edit</i>
	                    </div>
	                </button>
	                <button type="button" class="mr-0 ml-0 v-btn v-btn--icon theme--light" @click="deleteCaja(props.item.id_caja)">
	                    <div class="v-btn__content">
	                        <i aria-hidden="true" class="v-icon material-icons theme--light" style="font-size: 16px;">delete</i>
	                    </div>
	                </button>
	            </td>
	        </template>
	    </v-data-table>
	</v-card>

</div>
</template>

<script>
    export default {
        data(){
            return {
                status      : 1,
        		cajaList 	: [],
            }
        },

        mounted() {
            Global.$on('getCajaList', () => {
                this.getCajaList();
            });
        },

        methods: {
            editCaja : function(id_caja){
                Global.$emit('editCaja', id_caja);
            },

            getCajaList : function(){
	            this.$root.block_ui();
	            axios.post('cajas/getCajaList', {
	                'status' : this.status
	            }).then(response => {
	                this.cajaList = response.data;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            deleteCaja : function(id_caja){
	            if(confirm("¿Estás seguro?")){
	                this.$root.block_ui();
	                axios.post('cajas/deleteCaja', {
	                    id_caja : id_caja
	                }).then(response => {
	                    this.getCajaList();
	                    
	                    this.$root.show_message('success', 'La caja fue eliminada correctamente');
	                }).catch(error => {
	                    this.$root.show_message('error', 'Oops, algo salió mal');
	                }).then(() => {
	                    this.$root.unblock_ui();
	                });
	            }
	        }
        },
    }
</script>