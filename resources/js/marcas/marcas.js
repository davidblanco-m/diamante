
Vue.component('marca-list', require('./MarcaList.vue').default);
Vue.component('save-marca', require('./SaveMarca.vue').default);

new Vue({
    el: '#app',

    mounted(){
        Global.$emit('getMarcaList');
    },
});

