<template>
<div>

	<div class="text-xs-right">
        <br>
        <v-btn @click="importProductoList()" color="info ma-0" small text-right>
            <v-icon left dark>cloud_upload</v-icon> 
            Importar Productos Nuevos
        </v-btn>
    </div>
	
	<v-dialog v-model="dialog" width="500px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Subir Excel</v-card-title>
            
            <v-container>
                <v-layout row wrap>
                    <v-flex xs12>
                        <input type="file" ref="excel" accept=".xlsx, .xls, .csv" />
                    </v-flex>
                </v-layout>
            </v-container>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn flat color="primary" @click="dialog = false;">Cancelar</v-btn>
                <v-btn flat @click="saveProductolistFromExcel()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>  

</div>
</template>

<script>
    export default {
    	props: ['marca'],

        data(){
            return {
            	dialog          	: false,
            }
        },

        mounted() {

        },

        methods: {
	        importProductoList : function(){
	            this.dialog = true;

	            /* Reset file input */
	            
	            this.$refs.excel.type      = 'text';
	            this.$refs.excel.type      = 'file';
	        },

	        saveProductolistFromExcel : function(){
	            if(!confirm('¿Estás seguro?')){
	                return;
	            }

	            var formData = new FormData();
	            formData.append('id_marca', this.marca.id_marca)
	            formData.append('excel', this.$refs.excel.files[0]);

	            this.$root.block_ui();
	            axios.post('productos/saveProductolistFromExcel', 
	                formData,
	                { headers: { 'Content-Type': 'multipart/form-data' } },
	            ).then(response => {
	                this.dialog = false;
	                Global.$emit('getProductoList');

	                this.$root.show_message('success', 'Los productos fueron importados correctamente');
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });        
	        },  
	    },
    }
</script>