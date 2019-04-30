new Vue({
    el: '#app',

    data: {
        showSidebar             : false,
        currentMarca            : '',
        currentStatus           : 1,
        marcaList               : [],
        tipoproductoList        : [],
        searchProduct           : '',
        productoList            : [],
        productoDialog          : false,
        producto                : { status : true },
        saveProductoUrl         : '',
        productoStockDialog     : false,
        currentIdProducto       : '',
        currentIdProductoStock  : 1,
        currentCBarra           : '',
        productoStockList       : [],

        /* Form Rules */

        required            : v => !!v || 'Este campo es obligatorio',
        maxChars            : v => !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres',
        email               : v => !!v && /.+@.+/.test(v) || 'El e-mail debe ser válido',
    },

    mounted(){
        this.getData();
    },

    methods: {

    /* ====================================================================== *
            GET DATA
     * ====================================================================== */

        getData : function(){
            this.block_ui();
            axios.post('productos/getData').then(response => {
                this.marcaList              = response.data['marcaList'];
                this.tipoproductoList       = response.data['tipoproductoList'];
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

    /* ====================================================================== *
            PRODUCTS (LIST, NEW, EDIT, DELETE)
     * ====================================================================== */

        getProductoList : function(){
            this.block_ui();
            axios.post('productos/getProductoList', {
                'id_marca'  : this.currentMarca.id_marca,
                'status'    : this.currentStatus
            }).then(response => {
                this.productoList   = response.data;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        newProducto : function(){
            this.$refs.productoForm.resetValidation();
            this.producto           = { status : true, id_marca: this.currentMarca.id_marca };
            this.productoDialog     = true;
            this.saveProductoUrl   = 'productos/insertProducto';
        },

        editProducto : function(id_producto){
            this.$refs.productoForm.resetValidation();
            this.saveProductoUrl   = 'productos/updateProducto';
            
            this.block_ui();
            axios.post('productos/getProducto', {
                id_producto : id_producto
            }).then(response => {
                this.producto           = response.data;
                this.productoDialog     = true;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        saveProducto : function(){
            if (this.$refs.productoForm.validate()) {
                this.block_ui();
                axios.post(this.saveProductoUrl, {
                    'producto' : this.producto
                }).then(response => {
                    this.productoDialog    = false;
                    this.getProductoList();

                    this.show_message('success', 'El producto fue guardado correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        },

        deleteProducto : function(id_producto){
            if(confirm("¿Estás seguro?")){
                this.block_ui();
                axios.post('productos/deleteProducto', {
                    id_producto : id_producto
                }).then(response => {
                    this.getProductoList();
                    
                    this.show_message('success', 'El producto fue eliminado correctamente');
                }).catch(error => {
                    this.show_message('error', 'Oops! Algo salió mal');
                }).then(() => {
                    this.unblock_ui();
                });
            }
        },

    /* ====================================================================== *
            STOCK OF A PRODUCT
     * ====================================================================== */    

        productoStock : function(id_producto){
            this.currentIdProducto  = id_producto;
            this.currentCBarra      = '';

            this.block_ui();
            axios.post('productos/getProductoStockList', {
                id_producto : id_producto
            }).then(response => {
                this.productoStockList          = response.data;
                this.productoStockDialog        = true;
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

        addProductoStock : function(){
            this.productoStockList.push({ 
                id_producto_stock   : this.currentIdProductoStock * -1, 
                id_producto         : this.currentIdProducto, 
                cbarra              : this.currentCBarra 
            });

            this.currentIdProductoStock++;
            this.currentCBarra = '';
        },

        deleteProductoStock : function(id_producto_stock){
            this.productoStockList = this.productoStockList.filter(obj => obj.id_producto_stock != id_producto_stock);
        },

        saveProductoStockList : function(id_producto){
            this.block_ui();
            axios.post('productos/saveProductoStockList', {
                'id_producto'       : this.currentIdProducto,
                'productoStockList' : this.productoStockList
            }).then(response => {
                this.productoStockDialog        = false;
                this.getProductoList();

                this.show_message('success', 'La existencia del producto fue guardada correctamente');
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });
        },

    }
});

