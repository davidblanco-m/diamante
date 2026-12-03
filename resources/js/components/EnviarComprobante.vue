<template>
	<v-dialog v-model="dialog" max-width="420">
		<v-card>
			<v-card-title class="grey lighten-4 py-4 title">
				Enviar comprobante por WhatsApp
			</v-card-title>

			<v-container class="px-6">
				<div class="caption grey--text mb-2">Folio {{ id_venta }}</div>

				<v-text-field
					ref="telefono"
					v-model="telefono"
					label="WhatsApp del cliente (10 dígitos)"
					prefix="+52"
					type="tel"
					maxlength="14"
					outlined
					dense
					:error-messages="error"
					@input="error = ''"
					@keyup.enter="enviar()"
				></v-text-field>

				<div class="caption grey--text">Mensaje que se va a enviar:</div>
				<div class="mensaje">{{ mensaje }}</div>
			</v-container>

			<v-card-actions>
				<v-spacer></v-spacer>
				<v-btn text @click="dialog = false">Cancelar</v-btn>
				<v-btn dark color="#25D366" :disabled="mensaje == ''" @click="enviar()">
					<v-icon left>send</v-icon> Enviar comprobante
				</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script>
	export default {
		data(){
			return {
				dialog 		: false,
				id_venta 	: null,
				telefono 	: '',
				mensaje 	: '',
				error 		: '',
			}
		},

		methods: {

			/* abre el dialogo con los datos de la venta (llamar con this.$refs.<ref>.open(id_venta)) */
			open : function(id_venta){
				this.id_venta 	= id_venta;
				this.telefono 	= '';
				this.mensaje 	= '';
				this.error 		= '';

				this.$root.block_ui();
				axios.post('comprobantes/getComprobante', {
					'id_venta' : id_venta,
				}).then(response => {
					if(typeof response.data !== 'object'){
						this.$root.show_message('error', response.data);
						return;
					}

					this.telefono 	= response.data.telefono || '';
					this.mensaje 	= response.data.mensaje;
					this.dialog 	= true;

					setTimeout(()=>{ this.$refs.telefono && this.$refs.telefono.focus(); }, 200);
				}).catch(error => {
					this.$root.show_message('error', 'Oops! Algo salió mal');
				}).then(() => {
					this.$root.unblock_ui();
				});
			},

			/* deja solo los 10 digitos (acepta +52 / 52 / 521 al inicio) */
			normalizar : function(telefono){
				var digitos = (telefono + '').replace(/\D/g, '');

				if(digitos.length == 13 && digitos.indexOf('521') === 0){
					digitos = digitos.substr(3);
				}else if(digitos.length == 12 && digitos.indexOf('52') === 0){
					digitos = digitos.substr(2);
				}

				return digitos.length == 10 ? digitos : null;
			},

			enviar : function(){
				var telefono = this.normalizar(this.telefono);

				if(!telefono){
					this.error = 'El número debe tener 10 dígitos';
					return;
				}

				// se abre en el mismo click para que el navegador no lo bloquee como popup
				window.open('https://wa.me/52' + telefono + '?text=' + encodeURIComponent(this.mensaje), '_blank');

				axios.post('comprobantes/registrarEnvio', {
					'id_venta' : this.id_venta,
					'telefono' : telefono,
				}).then(response => {
					if(response.data == ''){ // no errors
						this.dialog = false;
						this.$emit('enviado', this.id_venta);
					}else{
						this.$root.show_message('error', response.data);
					}
				}).catch(error => {
					this.$root.show_message('error', 'Se abrió WhatsApp, pero no se pudo registrar el envío');
				});
			},
		},
	}
</script>

<style scoped>
	.mensaje{
		white-space: pre-wrap;
		font-size: 12px;
		line-height: 16px;
		background: #f7f7f7;
		border-radius: 4px;
		padding: 10px;
		max-height: 220px;
		overflow-y: auto;
	}
</style>
