<template>
<div>

    <v-btn fab bottom right dark fixed @click.stop="nuevo()">
        <v-icon>add</v-icon>
    </v-btn>

    <v-dialog v-model="dialog" width="800px">
        <v-card>
            <v-card-title class="grey lighten-4 py-4 title">Usuario</v-card-title>
            
            <v-form ref="usuarioForm">
                <v-container grid-list-xl>
                    <v-row dense>
                        <v-col cols="12" sm="12" md="6">
                            <v-text-field v-model="usuario.name" :rules="[required, maxChars]" label="Nombre" ref="name"></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-switch inset v-model="usuario.status" label="Status"></v-switch>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field v-model="usuario.username" :rules="[required, maxChars]" label="Usuario" ></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-select  :items="typeRoles" item-text="description" item-value="id" v-model="usuario.role" :rules="[required]" label="Rol"></v-select>
                        </v-col>
                        
                        <v-col cols="12" sm="12" md="6">
                            <v-text-field v-model="usuario.email" :rules="[required, email]" label="Email"></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="12" md="6">
                            <v-text-field v-model="usuario.password" v-show="isNew" :rules="[required, maxChars]" label="Password"  :append-icon="show_password ? 'fas fa-eye' : 'fas fa-eye-slash'" 
                            :type="show_password ? 'text' : 'password'" @click="selectAll" @click:append="show_password = !show_password"></v-text-field>

                            <v-text-field v-model="usuario.password" v-show="!isNew" :rules="[required, maxChars]" label="Password"  
                            :type="'password'" @click="selectAll"></v-text-field>
                        </v-col>
                    </v-row>
                </v-container>
            </v-form>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="grey darken-1" @click="dialog = false;">Cancelar</v-btn>
                <v-btn text color="success" @click="save()">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
    

</div>
</template>

<script>
    export default {
        data(){
            return {
                dialog          : false,
                show_password   : false,
                isNew           : false,
                usuario         : {},
                saveUrl         : '',
                typeRoles       : [
                    
                    { description   : "Super",              id : "super" },
                    { description   : "Admin",              id : "admin" },
                    { description   : "Admin de Ventas",    id : "ventas-admin" },
                    { description   : "Ventas",             id : "ventas" }

                ], 
                reg             : /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))$/,

                /* Form Rules */

                required            : v => !!v || 'Este campo es obligatorio',
                maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
                email               : v => !!v && this.emailValido(v) || 'E-mail Debe ser válido',
            }
        },

        mounted() {
            Global.$on('edit', (id_usuario) => {
                this.edit(id_usuario);
            });
        },

        methods: {

            selectAll : function(e){
                e.target.select();
            },
            
            nuevo : function(){
                this.usuario    = { status : true, };
                this.dialog     = true;
                this.isNew      = true;
                this.saveUrl    = 'usuarios/insert';
                setTimeout(() => { this.$refs.usuarioForm.resetValidation(); this.show_password = false; }, 1);
                setTimeout(() => { this.$refs.name.focus(); }, 200);
            },

            edit : function(id_usuario){
                this.saveUrl   = 'usuarios/update';
                
                this.$root.block_ui();
                axios.post('usuarios/get', {
                    id_usuario : id_usuario
                }).then(response => {
                    this.usuario                = response.data;
                    this.usuario['password']    = 'Es secreto, no podemos mostrar la contraseña';
                    this.dialog                 = true;

                    setTimeout(() => { this.$refs.usuarioForm.resetValidation(); }, 1);
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },


            save : function(){
                if (this.$refs.usuarioForm.validate()) {
                    this.$root.block_ui();

                    axios.post(this.saveUrl, {
                        'usuario' : this.usuario
                    }).then(response => {
                        if(this.saveUrl=="usuarios/update"){
                            this.$root.show_message('success', 'El usuario fue guardado correctamente');
                            this.dialog    = false;
                            Global.$emit('getUsuarioList');
                        }else{
                            if(response.data == ''){ // no errors
                                this.dialog    = false;
                                Global.$emit('getUsuarioList');
                                this.$root.show_message('success', 'El usuario fue guardado correctamente');
                            }else{ // errors found :(
                                this.$root.show_message('error', response.data);
                            }
                        }
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops! Algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });

                }
            },

            emailValido: function() {
              return (this.usuario.email == "")? "" : (this.reg.test(this.usuario.email)) ? true : false;
            },

        }
            
    }
</script>        


