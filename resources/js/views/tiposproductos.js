new Vue({
    el: '#app',

    data: {
        tipoproductoDialog      : false,
        currentStatus           : 1,
        tipoproductoList        : [],
        tipoproducto            : {},
        saveTipoproductoUrl     : '',

        /* Form Rules */

        required            : v => !!v || 'Este campo es obligatorio',
        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
    },

    mounted(){
        this.getTipoproductoList();
    },

    methods: {
        getTipoproductoList : function(){
            this.block_ui();
            axios.post('tiposproductos/getTipoproductoList', {
                'status' : this.currentStatus
            }).then(response => {
                this.tipoproductoList = response.data;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        newTipoproducto : function(){
            this.$refs.tipoproductoForm.resetValidation();
            this.tipoproducto          = { status : true, };
            this.tipoproductoDialog    = true;
            this.saveTipoproductoUrl   = 'tiposproductos/insertTipoproducto';
        },

        editTipoproducto : function(id_tipoproducto){
            this.$refs.tipoproductoForm.resetValidation();
            this.saveTipoproductoUrl   = 'tiposproductos/updateTipoproducto';
            
            this.block_ui();
            axios.post('tiposproductos/getTipoproducto', {
                id_tipoproducto : id_tipoproducto
            }).then(response => {
                this.tipoproducto          = response.data;
                this.tipoproductoDialog    = true;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        saveTipoproducto : function(){
            if (this.$refs.tipoproductoForm.validate()) {
                this.block_ui();
                axios.post(this.saveTipoproductoUrl, {
                    'tipoproducto' : this.tipoproducto
                }).then(response => {
                    this.tipoproductoDialog    = false;
                    this.getTipoproductoList();

                    this.show_message('success', 'El tipo de producto fue guardado correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        },

        deleteTipoproducto : function(id_tipoproducto){
            if(confirm("¿Estás seguro?")){
                this.block_ui();
                axios.post('tiposproductos/deleteTipoproducto', {
                    id_tipoproducto : id_tipoproducto
                }).then(response => {
                    this.getTipoproductoList();
                    
                    this.show_message('success', 'El tipo de producto fue eliminado correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops, algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        }
    }
});

