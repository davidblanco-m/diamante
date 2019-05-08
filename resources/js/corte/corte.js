
Vue.component('abrir-corte', require('./AbrirCorte.vue').default);
Vue.component('get-corte', require('./GetCorte.vue').default);

new Vue({
    el: '#app',

    mounted(){
        Global.$emit('getCorte');
    },

});

