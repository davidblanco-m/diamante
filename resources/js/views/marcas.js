new Vue({
    el: '#app',

    data: {
        showSidebar        : false,
        marcaDialog        : false,
        datepickerDialog   : false,
        currentStatus      : 1,
        marcaList          : [],
        marca              : {},
        saveMarcaUrl       : '',
        showMessage        : false,
        messageColor       : 'success',
        message            : '',

        /* Form Rules */

        required            : v => !!v || 'Este campo es obligatorio',
        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
        email               : v => !!v && /.+@.+/.test(v) || 'El e-mail debe ser válido',
    },

    mounted(){
        this.getMarcaList();
    },

    watch: {
        datepickerDialog (val) { // set datepicker to open in year
            val && setTimeout(() => (this.$refs.datepicker.activePicker = 'YEAR'))
        }
    },

    methods: {
        getMarcaList : function(){
            this.block_ui();
            axios.post('marcas/getMarcaList', {
                'status' : this.currentStatus
            }).then(response => {
                this.marcaList = response.data;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        newMarca : function(){
            this.$refs.marcaForm.resetValidation();
            this.marca          = { status : true, };
            this.marcaDialog    = true;
            this.saveMarcaUrl   = 'marcas/insertMarca';
        },

        editMarca : function(id_marca){
            this.$refs.marcaForm.resetValidation();
            this.saveMarcaUrl   = 'marcas/updateMarca';
            
            this.block_ui();
            axios.post('marcas/getMarca', {
                id_marca : id_marca
            }).then(response => {
                this.marca          = response.data;
                this.marcaDialog    = true;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        saveMarca : function(){
            if (this.$refs.marcaForm.validate()) {
                this.block_ui();
                axios.post(this.saveMarcaUrl, {
                    'marca' : this.marca
                }).then(response => {
                    this.marcaDialog    = false;
                    this.getMarcaList();

                    this.show_message('success', 'La marca fue guardada correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        },

        deleteMarca : function(id_marca){
            if(confirm("¿Estás seguro?")){
                this.block_ui();
                axios.post('marcas/deleteMarca', {
                    id_marca : id_marca
                }).then(response => {
                    this.getMarcaList();
                    
                    this.show_message('success', 'La marca fue eliminada correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops, algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        }
    }
});

