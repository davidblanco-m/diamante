
Vue.component('caja-list', require('./CajaList.vue').default);
Vue.component('save-caja', require('./SaveCaja.vue').default);

new Vue({
    el: '#app',

    mounted(){
        Global.$emit('getCajaList');
    },
});

