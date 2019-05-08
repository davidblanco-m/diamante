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
				      @change="getTipoproductoList()"
				      label="Estado"
				    ></v-select>
                </v-flex>
            </v-layout>

        </v-card-title>
	    <v-data-table
	        :headers="[
	            { text: 'Id', value: 'id', sortable: false },
	            { text: 'Nombre', value: 'nombre' },
	            { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
	        ]"
	        :items="tipoproductoList"
	        :rows-per-page-items="[50, 80, 100]"
	    >
	        <template v-slot:items="props">
	            <td>{{ props.item.id_tipoproducto }}</td>
	            <td>{{ props.item.nombre }}</td>
	            <td class="justify-center layout">
	                <button type="button" class="mr-0 ml-0 v-btn v-btn--icon theme--light" @click="editTipoproducto(props.item.id_tipoproducto)">
	                    <div class="v-btn__content">
	                        <i aria-hidden="true" class="v-icon material-icons theme--light" style="font-size: 16px;">edit</i>
	                    </div>
	                </button>
	                <button type="button" class="mr-0 ml-0 v-btn v-btn--icon theme--light" @click="deleteTipoproducto(props.item.id_tipoproducto)">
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
                status           	: 1,
        		tipoproductoList    : [],
            }
        },

        mounted() {
            Global.$on('getTipoproductoList', () => {
                this.getTipoproductoList();
            });
        },

        methods: {
            editTipoproducto : function(id_tipoproducto){
                Global.$emit('editTipoproducto', id_tipoproducto);
            },

            getTipoproductoList : function(){
	            this.$root.block_ui();
	            axios.post('tiposproductos/getTipoproductoList', {
	                'status' : this.status
	            }).then(response => {
	                this.tipoproductoList = response.data;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },

            deleteTipoproducto : function(id_tipoproducto){
	            if(confirm("¿Estás seguro?")){
	                this.$root.block_ui();
	                axios.post('tiposproductos/deleteTipoproducto', {
	                    id_tipoproducto : id_tipoproducto
	                }).then(response => {
	                    this.getTipoproductoList();
	                    
	                    this.$root.show_message('success', 'El tipo de producto fue eliminado correctamente');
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