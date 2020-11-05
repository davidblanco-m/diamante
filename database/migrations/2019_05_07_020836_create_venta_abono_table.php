<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateVentaAbonoTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('venta_abono', function (Blueprint $table) {
            $table->bigIncrements('id_venta_abono');
            $table->unsignedBigInteger('id_venta');
            $table->string('descripcion')->nullable();
            $table->string('tipo');
            $table->decimal('importe', 20, 2);
            $table->string('naturaleza');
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
        Schema::dropIfExists('venta_abono');
    }
}
