Vue.component('index', require('./Index.vue').default);
Vue.component('log-cargos', require('./LogCargos.vue').default);

Vue.component('enviar-comprobante', require('../components/EnviarComprobante.vue').default);

new Vue({
    el: '#app',

    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

