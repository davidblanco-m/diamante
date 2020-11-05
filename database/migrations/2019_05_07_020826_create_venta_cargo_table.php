<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateVentaCargoTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('venta_cargo', function (Blueprint $table) {
            $table->bigIncrements('id_venta_cargo');
            $table->unsignedBigInteger('id_venta');
            $table->unsignedBigInteger('id_producto');
            $table->string('cbarra');
            $table->string('nombre');
            $table->string('descripcion')->nullable();
            $table->string('descripcion_descuento')->nullable();
            $table->integer('cantidad');
            $table->decimal('importe', 20, 2);
            $table->decimal('descuento', 20, 2)->nullable();
            $table->string('naturaleza');
            $table->timestamps();
        });

        Schema::table('venta_cargo', function($table) {
           $table->foreign('id_venta')->references('id_venta')->on('venta');
           $table->foreign('id_producto')->references('id_producto')->on('producto');
       });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('venta_cargo');
    }
}
