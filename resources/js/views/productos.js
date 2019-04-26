new Vue({
    el: '#app',

    data: {
        showSidebar        : false,
        productoDialog     : false,
        currentIdMarca     : '',
        marcaList          : [],
        searchProduct      : '',
        productoList       : [],
        producto           : {},
        saveProductoUrl    : '',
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

    methods: {
        activateMessage : function(color, message){
            this.showMessage    = true;
            this.messageColor   = color;
            this.message        = message;
        },

        getMarcaList : function(){
            axios.post('productos/getMarcaList').then(response => {
                this.marcaList      = response.data;
            });
        },

        getProductoList : function(){
            console.log(this.currentIdMarca);
            axios.post('productos/getProductoList', {
                'id_marca' : this.currentIdMarca
            }).then(response => {
                this.productoList   = response.data;
            });
        },

        newProducto : function(){
            this.$refs.productoForm.reset();
            this.producto           = {};
            this.productoDialog     = true;
            this.saveProductoUrl   = 'productos/insertProducto';
        },

        editMarca : function(id_marca){
            this.$refs.marcaForm.reset();
            this.saveProductoUrl   = 'productos/updateProducto';
            
            axios.post('productos/getProducto', {
                id_marca : id_marca
            }).then(response => {
                this.producto           = response.data;
                this.productoDialog     = true;
            });
        },

        saveMarca : function(){
            axios.post(this.saveProductoUrl, {
                'producto' : this.producto
            }).then(response => {
                this.productoDialog    = false;
                this.getProductoList();

                this.activateMessage('success', 'El producto fue guardado correctamente');
            }).catch(error => {
                this.activateMessage('error', 'Oops! Algo salió mal');
            });
        },

        deleteMarca : function(id_marca){
            axios.post('productos/deleteProducto', {
                id_marca : id_marca
            }).then(response => {
                this.getProductoList();
                
                this.activateMessage('success', 'El producto fue eliminado correctamente');
            }).catch(error => {
                this.activateMessage('error', 'Oops, algo salió mal');
            });
        }
    }
});

