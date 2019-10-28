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

        <v-simple-table class="elevation-1">
            <thead>
                <tr>
                    <th>Marca</th>
                    <th>Nombre del Responsable</th>
                    <th>Celular</th>
                    <th>Pagos</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in marcaList" :key="item.id_marca">
                    <td>{{item.marca}}</td>
                    <td>{{item.nombre_responsable}}</td>
                    <td>{{item.celular}}</td>
                    <td>
                        
                        <span v-for="row in item.pagos.slice().reverse()" :key="row.id_pago" class="mr-1">

                            <v-tooltip top>
                                <template v-slot:activator="{ on }">
                                    <span v-on="on">
                                        
                                        <v-icon small v-bind:color="row.pagado ? 'green' : 'gray'">
                                            {{ row.pagado ? 'check_circle' : 'cancel' }}
                                        </v-icon>

                                    </span>
                                </template>
                                <span>
                                    {{row.descripcion}}
                                </span>
                            </v-tooltip>

                        </span>

                    </td>
                    <td>
                        <v-btn icon @click="editDescuento(item.id_marca)" class="mr-0 ml-0">
                            <v-icon small>arrow_downward</v-icon>
                        </v-btn>
                        <v-btn icon @click="editMarca(item.id_marca)" class="mr-0 ml-0">
                            <v-icon small>edit</v-icon>
                        </v-btn>
                        <v-btn icon @click="deleteMarca(item.id_marca)" class="mr-0 ml-0">
                            <v-icon small>delete</v-icon>
                        </v-btn>
                    </td>
                </tr>
            </tbody>
        </v-simple-table>
    </v-card>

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

            this.getMarcaList();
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
                    console.log(response.data);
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