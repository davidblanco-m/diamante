
Vue.component('index', require('./Index.vue').default);
Vue.component('edit-marca', require('./EditMarca.vue').default);
Vue.component('edit-descuento', require('./EditDescuento.vue').default);

new Vue({
    el: '#app',

    mounted(){
        Global.$emit('getMarcaList');
    },
});

