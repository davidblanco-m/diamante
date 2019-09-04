
Vue.component('index', require('./Index.vue').default);
Vue.component('marca', require('./Marca.vue').default);
Vue.component('descuento', require('./Descuento.vue').default);

new Vue({
    el: '#app',
    
    vuetify: new Vuetify({
  		icons: {
    		iconfont: 'mdiSvg',
  		},
	}),

    mounted(){
        Global.$emit('getMarcaList');
    },
});

