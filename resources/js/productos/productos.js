
Vue.component('index', require('./Index.vue').default);
Vue.component('import-producto-list', require('./ImportProductoList.vue').default);
Vue.component('edit-producto', require('./EditProducto.vue').default);
Vue.component('get-producto-stock', require('./GetProductoStock.vue').default);
Vue.component('add-producto-stock', require('./AddProductoStock.vue').default);
Vue.component('remove-producto-stock', require('./RemoveProductoStock.vue').default);

new Vue({
    el: '#app',
});

