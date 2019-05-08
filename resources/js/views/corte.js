new Vue({
    el: '#app',

    data: {
        nuevoCorteDialog    : false,
        cajaList            : [],
        currentCorte        : {},
        corte               : {},

        /* Form Rules */

        required            : v => !!v || 'Este campo es obligatorio',
    },

    mounted(){
        this.getCorte();
    },

    methods: {
        getCorte : function(){
            this.block_ui();
            axios.post('corte/getCorte').then(response => {
                console.log(response.data);
                this.currentCorte = response.data;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        newCorte : function(){
            this.block_ui();
            axios.post('corte/getCajaList').then(response => {
                this.cajaList           = response.data;
                this.corte              = { id_caja : this.cajaList[0].id_caja };
                this.nuevoCorteDialog   = true;

                this.$refs.nuevoCorteForm.resetValidation();
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        insertCorte : function(){
            if (this.$refs.nuevoCorteForm.validate()) {
                this.block_ui();
                axios.post('corte/insertCorte', {
                    'corte' : this.corte
                }).then(response => {
                    this.nuevoCorteDialog  = false;
                    this.getCorte();

                    this.show_message('success', 'El corte fue guardado correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        }
    }
});

