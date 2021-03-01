<template>
<div>

    <h2>Usuarios</h2>

    <br>

    <v-card>
        <v-card-title class="pa-0">

            <v-select
                filled
                hide-details
                :items="[
                    { value: 1, text: 'Activos' },
                    { value: 0, text: 'Inactivos' },
                ]"
                item-text="text"
                item-value="value"
                v-model="status"
                @change="getList()"
                label="Estado"
            ></v-select>

        </v-card-title>

        <v-data-table
          :headers="[
                { text: 'Nombre', value: 'name' },
                { text: 'Usuario', value: 'username'},
                { text: 'Rol', value: 'role'},
                { text: 'Status', value: 'status'},
                { text: '', value: 'accion', align: 'right'},
            ]"
            :items="usuarioList"  :sort-by="'name'" :sort-desc="false" class="elevation-1" hide-default-footer disable-pagination :mobile-breakpoint="0" >
            
            <template v-slot:item.role="{ item }">
                {{item.role=="super" ? 'Super' : item.role=="admin" ? 'Admin' : item.role=="ventas-admin" ? 'Admin de Ventas' : item.role=="ventas" ? 'Ventas' : 'not-found'}}
            </template>
            <template v-slot:item.status="{ item }">
                {{item.status ? 'Activo' : 'Inactivo'}}
            </template>

            <template v-slot:item.accion="{ item }">
                <v-btn icon @click="edit(item.id_usuario)" class="mr-0 ml-0">
                    <v-icon small>edit</v-icon>
                </v-btn>
                <v-btn icon @click="deleteUsuario(item.id_usuario)" class="mr-0 ml-0">
                    <v-icon small>delete</v-icon>
                </v-btn>
            </template>
        </v-data-table>
    </v-card>

    <usuario></usuario>

</div>
</template>

<script>
    export default {
        data(){
            return {
                usuarioList         : [],
                status              : 1,
                usuario_session     : null,
            }
        },

        mounted() {
            Global.$on('getUsuarioList', () => {
                this.getList();
            });

            this.getList();
        },

        methods: {
            
            getList : function(){
                this.$root.block_ui();
                axios.post('usuarios/getList', {
                    'status' : this.status
                }).then(response => {
                    this.usuarioList       = response.data.usuarioList;
                    this.usuario_session       = response.data.usuario_session;
                    if(this.usuario_session.role !== 'super'){
                        this.usuarioList = this.usuarioList.filter(function(obj) { return obj.role !== 'super'; });    
                    }
                    
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            edit : function(id_usuario){
                Global.$emit('edit', id_usuario);
            },

            deleteUsuario : function(id_usuario){
                console.log('here');
                if(confirm("¿Estás seguro?")){
                    this.$root.block_ui();
                    axios.post('usuarios/delete', {
                        id_usuario : id_usuario
                    }).then(response => {
                        this.getusuarioList();
                        this.$root.show_message('success', 'El usuario fue eliminado correctamente');
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops, algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });
                }
            },

        }
            
    }
</script>        


