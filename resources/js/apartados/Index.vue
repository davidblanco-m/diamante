<template>
<div>

    <h1>Apartados</h1>

    <br>
    
    <v-card>
        <v-card-title class="pa-0">

            <v-container>
               <v-row dense>
                    <v-col cols="12" sm="12" md="8">
                        <v-text-field
                            v-model.lazy="search"
                            append-icon="search"
                            label="Buscar"
                            single-line
                            hide-details
                            filled
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="12" md="4">
                       <v-select
                            filled
                            hide-details
                            :items="[
                                { value: 'activo', text: 'Activos' },
                                { value: 'entregado', text: 'Entregados' },
                                { value: 'desactivado', text: 'Desactivados' },
                            ]"
                            item-text="text"
                            item-value="value"
                            v-model="status"
                            @change="getData()"
                            label="Estado"
                        ></v-select>
                    </v-col>
                </v-row>
            </v-container>

        </v-card-title>

        <v-data-table
            :headers="[
                { text: 'ID', value: 'id_apartado' },
                { text: 'Producto', value: 'producto',  },
                { text: 'Pendiente', value: 'pendiente', align: 'right' },
                { text: 'Cliente', value: 'cliente' },
                { text: 'Comentarios', value: 'comentarios', align: 'center' },
                { text: 'Vencimiento', value: 'vencimiento', align: 'center' },
                { text: 'Creado', value: 'created_at', align: 'center' },
                { text: 'Tipo', value: 'tipo' },
                { text: 'Acciones', value: 'acciones', align: 'center', sortable: false },
            ]"
            :items="apartadoList"
            :search="search"
            :sort-by="'id_apartado'"
            :sort-desc="true"
            hide-default-footer
            disable-pagination
        >
            <template v-slot:item.producto="{ item }">
                <div>{{item.producto}}</div>
                <small class="grey--text text--darken-1">de: {{item.marca.marca}}</small>
            </template>

            <template v-slot:item.pendiente="{ item }">
                <div>${{item.precio - item.dejo | number_format}}</div>
                <small class="grey--text text--darken-1">${{item.precio | number_format}}</small> <small class="grey--text text--darken-1">- ${{item.dejo | number_format}}</small>
            </template>

            <template v-slot:item.cliente="{ item }">
                <div>{{item.cliente}}</div>
                <a @click="enviar_comprobante(item.id_apartado, item.celular_pais+item.celular, item.cliente, item.vencimiento, item.dejo, item.producto)"><small>{{item.celular}}</small></a>
            </template>

            <template v-slot:item.vencimiento="{ item }">
                {{item.vencimiento | date_format}}
            </template>

            <template v-slot:item.created_at="{ item }">
                <div>{{item.created_at | date_format}}</div>
                <small class="grey--text text--darken-1">por: {{item.user.username}}</small>
            </template>

            <template v-slot:item.tipo="{ item }">
                <v-chip color="blue" small dark v-show="item.tipo == 'apartado'">
                    Apartado
                </v-chip>
                <v-chip color="purple" small dark v-show="item.tipo == 'pedido'">
                    Pedido
                </v-chip>
            </template>

            <template v-slot:item.acciones="{ item }">
                <v-btn icon @click="editApartado(item.id_apartado)" class="mr-0 ml-0">
                    <v-icon small>edit</v-icon>
                </v-btn>
                <v-btn icon @click="deleteApartado(item.id_apartado)" class="mr-0 ml-0">
                    <v-icon small>delete</v-icon>
                </v-btn>
            </template>
           
        </v-data-table>

    </v-card>

    <apartado :marcaList="marcaList"></apartado>

</div>
</template>

<script>
    export default {
        data(){
            return {
                status          : 'activo',
                search          : '',
                apartadoList    : [],
                marcaList       : [],
            }
        },

        mounted() {
            Global.$on('getData', () => {
                this.getData();
            });

            this.getData();
        },

        methods: {
            editApartado : function(id_marca){
                Global.$emit('editApartado', id_marca);
            },

            getData : function(){
                this.$root.block_ui();
                axios.post('apartados/getData', {
                    'status' : this.status
                }).then(response => {
                    this.apartadoList   = response.data.apartadoList;
                    this.marcaList      = response.data.marcaList;
                }).catch(error => {
                    this.$root.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.$root.unblock_ui();
                });
            },

            deleteApartado : function(id_apartado){
                if(confirm("¿Estás seguro?")){
                    this.$root.block_ui();
                    axios.post('apartados/deleteApartado', {
                        id_apartado : id_apartado
                    }).then(response => {
                        Global.$emit('getData');
                        
                        this.$root.show_message('success', 'El apartado fue eliminado correctamente');
                    }).catch(error => {
                        this.$root.show_message('error', 'Oops, algo salió mal');
                    }).then(() => {
                        this.$root.unblock_ui();
                    });
                }
            },

            editApartado : function(id_apartado){
                Global.$emit('editApartado', id_apartado);
            },

            enviar_comprobante : function(id, celular, cliente, vencimiento, entregado, producto){
                var WhatsAppUrl = 'https://web.whatsapp.com/send';
                if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
                    WhatsAppUrl = 'https://api.whatsapp.com/send'; 
                }

                var fvencimiento    = Vue.filter('date_format')(vencimiento);

                var texto       = "Hola "+cliente+"!\n\nRecibimos tu anticipo de: *$"+entregado+"* en Punto Diamante \nDel producto: *"+producto+"*  \n\nLa fecha de vencimiento de tu anticipo es: *"+fvencimiento+"* \nDespués de esta fecha se perderá el derecho a la bonificación, devolución, reembolso o uso del monto anticipado sin excepción alguna. \n\n¡Muchas gracias! \n\nFolio: #"+id+"";
                window.open(WhatsAppUrl+"?phone="+celular+"&text="+window.encodeURIComponent(texto), '_blank')
            }

        },
    }
</script>