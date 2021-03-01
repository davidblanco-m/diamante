Vue.component('index', require('./Index.vue').default);
Vue.component('usuario', require('./Usuario.vue').default);

new Vue({
    el: '#app',
    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});