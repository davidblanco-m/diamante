Vue.component('index', require('./Index.vue').default);
Vue.component('actividad', require('./Actividad.vue').default);

new Vue({
    el: '#app',
    
    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

