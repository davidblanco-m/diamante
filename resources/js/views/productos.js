new Vue({
    el: '#app',

    data: {
        currentMarca            : '',
        currentStatus           : 1,
        marcaList               : [],
        tipoproductoList        : [],

        /* Producto (list/add/edito/delete) */

        searchProduct           : '',
        productoList            : [],
        productoDialog          : false,
        producto                : { status : true },
        saveProductoUrl         : '',

        /* Producto Stock */

        productoStockDialog     : false,
        currentIdProducto       : '',
        currentIdProductoStock  : 1,
        currentCBarra           : '',
        productoStockList       : [],

        /* Producto Imagen */

        productoImagenDialog    : false,

        /* Import Producto List */

        importProductoListDialog : false,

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
            if(this.currentMarca != '' && this.currentMarca != null){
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
            }
        },

        newProducto : function(){
            this.$refs.productoForm.resetValidation();
            this.producto           = { status : true, id_marca: this.currentMarca.id_marca };
            this.productoDialog     = true;
            this.saveProductoUrl   = 'productos/insertProducto';

            setTimeout(()=>{ $(this.$refs.productoNombre.$el).find('input').focus(); }, 200)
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

                setTimeout(()=>{ $(this.$refs.productoNombre.$el).find('input').focus(); }, 200)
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

                setTimeout(()=>{ $(this.$refs.currentCBarra.$el).find('input').focus(); }, 200)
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

    /* ====================================================================== *
            IMAGE OF A PRODUCT
     * ====================================================================== */    

        uploadProductoImagen : function(id_producto){
            this.currentIdProducto      = id_producto;
            this.productoImagenDialog   = true;

            /* Reset file input */
            
            this.$refs.imagen.type      = 'text';
            this.$refs.imagen.type      = 'file';
        },

        saveProductoImagen : function(){
            var formData = new FormData();
            formData.append('id_producto', this.currentIdProducto)
            formData.append('imagen', this.$refs.imagen.files[0]);

            this.block_ui();
            axios.post('productos/saveProductoImagen', 
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } },
            ).then(response => {
                this.productoImagenDialog = false;
                this.getProductoList();

                this.show_message('success', 'La imagen del producto fue guardada correctamente');
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });        
        },

    /* ====================================================================== *
            IMPORT PRODUCTO LIST FROM EXCEL
     * ====================================================================== */  

        importProductoList : function(){
            this.importProductoListDialog = true;

            /* Reset file input */
            
            this.$refs.excel.type      = 'text';
            this.$refs.excel.type      = 'file';
        },

        saveProductolistFromExcel : function(){
            if(!confirm('¿Estás seguro?')){
                return;
            }

            var formData = new FormData();
            formData.append('id_marca', this.currentMarca.id_marca)
            formData.append('excel', this.$refs.excel.files[0]);

            this.block_ui();
            axios.post('productos/saveProductolistFromExcel', 
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } },
            ).then(response => {
                this.importProductoListDialog = false;
                this.getProductoList();

                this.show_message('success', 'Los productos fueron importados correctamente');
            }).catch(error => {
                this.show_message('error', 'Oops! Algo salió mal');
            }).then(() => {
                this.unblock_ui();
            });        
        },  

    }
});

