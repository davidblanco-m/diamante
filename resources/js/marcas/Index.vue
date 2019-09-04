<template>
<div>

    <h1>Marcas</h1>

    <br>
    
    <v-card>
        <v-card-title class="pa-0">

            <v-select
                filled
                hide-details
                :items="[
                    { value: 1, text: 'Activas' },
                    { value: 0, text: 'Inactivas' },
                ]"
                item-text="text"
                item-value="value"
                v-model="status"
                @change="getMarcaList()"
                label="Estado"
            ></v-select>

        </v-card-title>
        <v-data-table
            :headers="[
                { text: 'Código', value: 'codigo' },
                { text: 'Marca', value: 'marca' },
                { text: 'Nombre del Responsable', value: 'nombre_responsable' },
                { text: 'Celular', value: 'celular' },
                { text: 'Email', value: 'email' },
                { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
            ]"
            :items="marcaList"
            :items-per-page="100"
        >
            <template v-slot:item.acciones="{ item }">
                <v-btn icon @click="editDescuento(item.id_marca)" class="mr-0 ml-0">
                    <v-icon small>arrow_downward</v-icon>
                </v-btn>
                <v-btn icon @click="editMarca(item.id_marca)" class="mr-0 ml-0">
                    <v-icon small>edit</v-icon>
                </v-btn>
                <v-btn icon @click="deleteMarca(item.id_marca)" class="mr-0 ml-0">
                    <v-icon small>delete</v-icon>
                </v-btn>
            </template>
        </v-data-table>
    </v-card>

    <input type="text" ref="jaja">

    <marca></marca>
    <descuento></descuento>

</div>
</template>

<script>
    export default {
        data(){
            return {
                status          : 1,
                marcaList       : [],
            }
        },

        mounted() {
            Global.$on('getMarcaList', () => {
                this.getMarcaList();
            });
        },

        methods: {
            editMarca : function(id_marca){
                Global.$emit('editMarca', id_marca);
            },

            getMarcaList : function(){
                this.$root.block_ui();
                axios.post('marcas/getMarcaList', {
                    'status' : this.status
                }).then(response => {
                    this.marcaList = response.data;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            deleteMarca : function(id_marca){
                if(confirm("¿Estás seguro?")){
                    this.$root.block_ui();
                    axios.post('marcas/deleteMarca', {
                        id_marca : id_marca
                    }).then(response => {
                        Global.$emit('getMarcaList');
                        
                        this.$root.show_message('success', 'La marca fue eliminada correctamente');
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops, algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });
                }
            },

            editDescuento : function(id_marca){
                Global.$emit('editDescuento', id_marca);
            },

        },
    }
</script>