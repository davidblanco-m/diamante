<template>
<div>

    <h1>Marcas</h1>

    <br>
    
    <v-card>
        <v-card-title class="pa-0">

            <v-layout row wrap>
                <v-flex xs12 sm12 class="pa-2">
                    <v-select
                        box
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
                </v-flex>
            </v-layout>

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
            :rows-per-page-items="[50, 80, 100]"
        >
            <template v-slot:items="props">
                <td>{{ props.item.codigo }}</td>
                <td>{{ props.item.marca }}</td>
                <td>{{ props.item.nombre_responsable }}</td>
                <td>{{ props.item.celular }}</td>
                <td>{{ props.item.email }}</td>
                <td class="justify-center layout">
                    <button type="button" class="mr-0 ml-0 v-btn v-btn--icon theme--light" @click="editMarca(props.item.id_marca)">
                        <div class="v-btn__content">
                            <i aria-hidden="true" class="v-icon material-icons theme--light" style="font-size: 16px;">edit</i>
                        </div>
                    </button>
                    <button type="button" class="mr-0 ml-0 v-btn v-btn--icon theme--light" @click="deleteMarca(props.item.id_marca)">
                        <div class="v-btn__content">
                            <i aria-hidden="true" class="v-icon material-icons theme--light" style="font-size: 16px;">delete</i>
                        </div>
                    </button>
                </td>
            </template>
        </v-data-table>
    </v-card>

    <save-marca></save-marca>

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
                this.block_ui();
                axios.post('marcas/getMarcaList', {
                    'status' : this.status
                }).then(response => {
                    this.marcaList = response.data;
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            },

            deleteMarca : function(id_marca){
                if(confirm("¿Estás seguro?")){
                    this.block_ui();
                    axios.post('marcas/deleteMarca', {
                        id_marca : id_marca
                    }).then(response => {
                        Global.$emit('getMarcaList');
                        
                        this.show_message('success', 'La marca fue eliminada correctamente');
                    }).catch(error => {
                        this.show_message('error', 'Oops, algo salió mal');
                    }).then(() => {
                        this.unblock_ui();
                    });
                }
            }
        },
    }
</script>