
Vue.component('producto-list', require('./ProductoList.vue').default);
Vue.component('import-producto-list', require('./ImportProductoList.vue').default);
Vue.component('save-producto', require('./SaveProducto.vue').default);
Vue.component('producto-stock', require('./ProductoStock.vue').default);
Vue.component('producto-imagen', require('./ProductoImagen.vue').default);

new Vue({
    el: '#app',

    data: {
        currentMarca            : '',
        marcaList               : [],
        tipoproductoList        : [],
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
            REFRESH PRODUCTS TABLE
     * ====================================================================== */

        getProductoList : function(){
            Global.$emit('getProductoList');
        },

    }
});

