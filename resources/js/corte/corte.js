
Vue.component('abrir-corte', require('./AbrirCorte.vue').default);
Vue.component('cerrar-corte', require('./CerrarCorte.vue').default);
Vue.component('contar-dinero', require('./ContarDinero.vue').default);
Vue.component('index', require('./Index.vue').default);

new Vue({
    el: '#app',

    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

