<template>
<div>
	
	<v-alert :value="true" color="info" icon="info" outline v-show="currentCorte=='' || currentCorte==null">
        No tienes un corte abierto
    </v-alert>

    <div v-show="currentCorte!='' && currentCorte!=null">
        Corte abierto
    </div>

</div>
</template>

<script>
    export default {
        data(){
            return {
                currentCorte        : {},
            }
        },

        mounted() {
            Global.$on('getCorte', () => {
                this.getCorte();
            });
        },

        methods: {
            getCorte : function(){
	            this.$root.block_ui();
	            axios.post('corte/getCorte').then(response => {
	                this.currentCorte = response.data;
	            }).catch(error => {
	                this.$root.show_message('error', 'Oops! Algo salió mal');
	            }).then(() => {
	                this.$root.unblock_ui();
	            });
	        },
        },
    }
</script>        


