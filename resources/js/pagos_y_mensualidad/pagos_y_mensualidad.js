
Vue.component('index', require('./Index.vue').default);
Vue.component('marca-resumen', require('./MarcaResumen.vue').default);
Vue.component('pagos', require('./Pagos.vue').default);
Vue.component('mensualidad', require('./Mensualidad.vue').default);
Vue.component('pago', require('./Pago.vue').default);
Vue.component('venta-marca-detalle', require('./VentaMarcaDetalle.vue').default);

new Vue({
    el: '#app',
    
    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

