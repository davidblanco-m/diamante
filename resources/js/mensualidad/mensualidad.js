
Vue.component('index', require('./Index.vue').default);

new Vue({
    el: '#app',
    
    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),
});

