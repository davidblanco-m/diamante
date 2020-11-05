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
                    <th>Fecha Ingreso</th>
                    <th class="text-center">Ajuste</th>
                    <th style="width: 25%;">Comentarios</th>
                    <th>País</th>
                    <th>Celular</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in marcaList" :key="item.id_marca">
                    <td>
                        {{item.marca}}
                        <small style="display: block;" class="grey--text text--darken-1">{{item.nombre_responsable}}</small>
                    </td>
                    <td>
                        {{item.created_at | date_format}}
                        <small style="display: block;" class="grey--text text--darken-1" v-show="item.plan == 'normal'">Mensualidad: ${{item.mensualidad}}</small>
                        <small style="display: block;" class="grey--text text--darken-1" v-show="item.plan == 'porcentaje'">Porcentaje: {{item.mensualidad}}%</small>
                    </td>
                    <td class="text-center">
                        <v-icon small color="green" v-show="item.ajuste">check_circle</v-icon>
                        <v-icon small color="red" v-show="!item.ajuste">cancel</v-icon>
                    </td>
                    <td>{{item.comentarios}}</td>
                    <td>{{item.celular_pais}}</td>
                    <td>{{item.celular}}</td>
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
                <tr>
                    <th class="text-right">TOTAL</th>
                    <th>${{total | number_format}}</th>
                    <th colspan="99"></th>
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
                total           : 0,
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
                    this.marcaList = response.data;

                    this.total = 0;
                    this.marcaList.forEach((row) => {
                        if(row.plan == 'normal'){
                            this.total += parseFloat(row.mensualidad);
                        }
                    })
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