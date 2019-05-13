
Vue.component('index', require('./Index.vue').default);
Vue.component('save-marca', require('./SaveMarca.vue').default);

new Vue({
    el: '#app',

    mounted(){
        Global.$emit('getMarcaList');
    },
});

