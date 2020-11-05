<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateLogCargo extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('log_cargo', function (Blueprint $table) {
            $table->bigIncrements('id_log_cargo');
            $table->unsignedBigInteger('id_corte');
            $table->unsignedBigInteger('id_producto_stock');
            $table->unsignedBigInteger('id_producto');
            $table->string('cbarra');
            $table->string('nombre');
            $table->string('descripcion')->nullable();
            $table->decimal('precio', 20, 2);
            $table->timestamps();
        });

        Schema::table('log_cargo', function($table) {
            $table->foreign('id_corte')->references('id_corte')->on('corte');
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
        Schema::dropIfExists('log_cargo');
    }
}
