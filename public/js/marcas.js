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
        activateMessage : function(color, message){
            this.showMessage    = true;
            this.messageColor   = color;
            this.message        = message;
        },

        getMarcaList : function(){
            axios.post('marcas/getMarcaList', {
                'status' : this.currentStatus
            }).then(response => {
                this.marcaList = response.data;
            });
        },

        newMarca : function(){
            this.$refs.marcaForm.reset();
            this.marca          = { status : true, };
            this.marcaDialog    = true;
            this.saveMarcaUrl   = 'marcas/insertMarca';
        },

        editMarca : function(id_marca){
            this.$refs.marcaForm.reset();
            this.saveMarcaUrl   = 'marcas/updateMarca';
            
            axios.post('marcas/getMarca', {
                id_marca : id_marca
            }).then(response => {
                this.marca          = response.data;
                this.marcaDialog    = true;
            });
        },

        saveMarca : function(){
            axios.post(this.saveMarcaUrl, {
                'marca' : this.marca
            }).then(response => {
                this.marcaDialog    = false;
                this.getMarcaList();

                this.activateMessage('success', 'La marca fue guardada correctamente');
            }).catch(error => {
                this.activateMessage('error', 'Oops! Algo salió mal');
            });
        },

        deleteMarca : function(id_marca){
            axios.post('marcas/deleteMarca', {
                id_marca : id_marca
            }).then(response => {
                this.getMarcaList();
                
                this.activateMessage('success', 'La marca fue eliminada correctamente');
            }).catch(error => {
                this.activateMessage('error', 'Oops, algo salió mal');
            });
        }
    }
});

