
Vue.component('index', require('./Index.vue').default);
Vue.component('import-producto-list', require('./ImportProductoList.vue').default);
Vue.component('save-producto', require('./SaveProducto.vue').default);
Vue.component('get-producto-stock', require('./GetProductoStock.vue').default);
Vue.component('add-producto-stock', require('./AddProductoStock.vue').default);
Vue.component('delete-producto-stock', require('./DeleteProductoStock.vue').default);

new Vue({
    el: '#app',
});

