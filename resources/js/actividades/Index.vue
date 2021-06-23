<template>
<div>

    <h1>Actividades</h1>

    <br>

    <actividad :usuario="currentUsuario" :date="date"></actividad>
    
    <v-card>
        <v-card-title class="pa-2">
           <v-row dense>
                <v-col cols="12" sm="12" md="8">
                    
                    <v-dialog
                        v-model="date_dialog"
                        width="290px"
                    >
                        <template v-slot:activator="{ on }">
                            <v-text-field
                                outlined
                                :value="formattedDate(date)"
                                label="Fecha Inicial"
                                readonly
                                v-on="on"
                                hide-details
                            ></v-text-field>
                        </template>
                        <v-date-picker v-model="date" @input="date_dialog = false; getData()" :show-current="false" locale="es-mx"></v-date-picker>
                    </v-dialog>

                </v-col>
                <v-col cols="12" sm="12" md="4">
                   
                    <v-select
                        outlined
                        hide-details
                        v-model="currentUsuario" 
                        :items="usuarioList" 
                        label="Usuario" 
                        @change="getData()"
                        return-object
                        item-text="name" 
                    >
                    </v-select>

                </v-col>
            </v-row>
        </v-card-title>

        <v-simple-table class="elevation-1">
            <thead>
                <tr>
                    <th>Descripción</th>
                    <th>Comentarios</th>
                    <th>Realizado</th>
                    <th>Fecha Realizado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in actividadList" :key="item.id_actividad">
                    <td>{{item.descripcion}}</td>
                    <td>{{item.comentarios}}</td>
                    <td>{{item.realizado}}</td>
                    <td>{{item.fecha_realizado | date_format}}</td>
                    <td>
                        <v-btn icon @click="editActividad(item.id_actividad)" class="mr-0 ml-0">
                            <v-icon small>edit</v-icon>
                        </v-btn>
                        <v-btn icon @click="deleteActividad(item.id_actividad)" class="mr-0 ml-0">
                            <v-icon small>delete</v-icon>
                        </v-btn>
                    </td>
                </tr>
            </tbody>
        </v-simple-table>

    </v-card>

</div>
</template>

<script>
    export default {
        data(){
            return {
                
                /* from & till date */

                date           : moment().format("YYYY-MM-DD"),
                date_dialog    : false,

                /* Usuarios */

                currentUsuario  : '',
                usuarioList     : [],

                /* Actividades */

                actividadList   : [],

            }
        },

        mounted() {
            this.getIniData();
        },

        methods: {

            formattedDate : function(date){
                return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
            },

            getIniData : function(){
                this.$root.block_ui();
                axios.post('actividades/getInitData').then(response => {
                    this.currentUsuario = response.data.currentUsuario;
                    this.usuarioList    = response.data.usuarioList;

                    this.getData();
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            getData : function(){
                this.$root.block_ui();
                axios.post('actividades/getData', {
                    'id_usuario'    : this.currentUsuario.id_usuario,
                    'fecha'         : this.date,
                }).then(response => {
                    console.log(response.data);
                    this.actividadList = response.data['actividadList'];

                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            editActividad : function(id_actividad){
                Global.$emit('editActividad', id_actividad);
            },

            deleteActividad : function(id_actividad){
                if(confirm("¿Estás seguro?")){
                    this.$root.block_ui();
                    axios.post('actividades/deleteActividad', {
                        id_actividad : id_actividad
                    }).then(response => {
                        this.getData();
                        
                        this.$root.show_message('success', 'La actividad fue eliminada correctamente');
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops, algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });
                }
            },

        },
    }
</script>