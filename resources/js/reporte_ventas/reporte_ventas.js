
Vue.component('index', require('./Index.vue').default);
Vue.component('venta', require('./Venta.vue').default);
Vue.component('venta-marca', require('./VentaMarca.vue').default);
Vue.component('venta-marca-detalle', require('./VentaMarcaDetalle.vue').default);

new Vue({
    el: '#app',

    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

