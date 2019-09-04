
Vue.component('index', require('./Index.vue').default);
Vue.component('import-producto-list', require('./ImportProductoList.vue').default);
Vue.component('producto', require('./Producto.vue').default);
Vue.component('producto-stock-get', require('./ProductoStockGet.vue').default);
Vue.component('producto-stock-add', require('./ProductoStockAdd.vue').default);
Vue.component('producto-stock-remove', require('./ProductoStockRemove.vue').default);

new Vue({
    el: '#app',

    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

