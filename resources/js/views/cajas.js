new Vue({
    el: '#app',

    data: {
        cajaDialog              : false,
        currentStatus           : 1,
        cajaList                : [],
        caja                    : {},
        saveCajaUrl             : '',

        /* Form Rules */

        required            : v => !!v || 'Este campo es obligatorio',
        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
    },

    mounted(){
        this.getCajaList();
    },

    methods: {
        getCajaList : function(){
            this.block_ui();
            axios.post('cajas/getCajaList', {
                'status' : this.currentStatus
            }).then(response => {
                this.cajaList = response.data;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        newCaja : function(){
            this.$refs.cajaForm.resetValidation();
            this.caja               = { status : true, };
            this.cajaDialog         = true;
            this.saveCajaUrl        = 'cajas/insertCaja';

            setTimeout(()=>{ $(this.$refs.cajaNombre.$el).find('input').focus(); }, 200)
        },

        editCaja : function(id_caja){
            this.$refs.cajaForm.resetValidation();
            this.saveCajaUrl   = 'cajas/updateCaja';
            
            this.block_ui();
            axios.post('cajas/getCaja', {
                id_caja : id_caja
            }).then(response => {
                this.caja   = response.data;
                this.cajaDialog     = true;

                setTimeout(()=>{ $(this.$refs.cajaNombre.$el).find('input').focus(); }, 200)
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        saveCaja : function(){
            if (this.$refs.cajaForm.validate()) {
                this.block_ui();
                axios.post(this.saveCajaUrl, {
                    'caja' : this.caja
                }).then(response => {
                    this.cajaDialog    = false;
                    this.getCajaList();

                    this.show_message('success', 'La caja fue guardada correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        },

        deleteCaja : function(id_caja){
            if(confirm("¿Estás seguro?")){
                this.block_ui();
                axios.post('cajas/deleteCaja', {
                    id_caja : id_caja
                }).then(response => {
                    this.getCajaList();
                    
                    this.show_message('success', 'La caja fue eliminada correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops, algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        }
    }
});

