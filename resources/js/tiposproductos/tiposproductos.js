
Vue.component('tipoproducto-list', require('./TipoproductoList.vue').default);
Vue.component('save-tipoproducto', require('./SaveTipoproducto.vue').default);

new Vue({
    el: '#app',

    mounted(){
        Global.$emit('getTipoproductoList');
    },
});

