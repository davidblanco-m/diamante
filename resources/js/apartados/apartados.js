Vue.component('index', require('./Index.vue').default);
Vue.component('apartado', require('./Apartado.vue').default);

new Vue({
    el: '#app',
    
    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

