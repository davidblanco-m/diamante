<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateComprobanteEnvioTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        // ultimo telefono al que se envio el comprobante de la venta (para reenviar)
        Schema::table('venta', function (Blueprint $table) {
            $table->string('telefono_cliente', 20)->nullable()->after('id_usuario_atencion');
        });

        // registro de cada vez que se pico el boton de enviar comprobante por whatsapp
        Schema::create('comprobante_envio', function (Blueprint $table) {
            $table->bigIncrements('id_comprobante_envio');
            $table->bigInteger('id_venta')->unsigned();
            $table->bigInteger('id_usuario')->unsigned();
            $table->string('telefono', 20);
            $table->text('mensaje');
            $table->timestamps();

            $table->foreign('id_venta')->references('id_venta')->on('venta');
            $table->foreign('id_usuario')->references('id_usuario')->on('usuario');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('comprobante_envio');

        Schema::table('venta', function (Blueprint $table) {
            $table->dropColumn('telefono_cliente');
        });
    }
}
