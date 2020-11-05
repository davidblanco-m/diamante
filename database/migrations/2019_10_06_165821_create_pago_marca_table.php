<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreatePagoMarcaTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('pago_marca', function (Blueprint $table) {
            $table->bigIncrements('id_pago_marca');
            $table->unsignedBigInteger('id_pago');
            $table->unsignedBigInteger('id_marca');
            $table->decimal('efectivo', 20, 2);
            $table->decimal('tarjeta', 20, 2);
            $table->decimal('total', 20, 2);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('pago_marca');
    }
}
