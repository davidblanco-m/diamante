<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateLogStockTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('log_stock', function (Blueprint $table) {
            $table->bigIncrements('id_log_stock');
            $table->unsignedBigInteger('id_producto');
            $table->unsignedBigInteger('id_user');
            $table->string('transaccion');
            $table->string('descripcion');
            $table->longText('cbarra');
            $table->timestamps();
        });

        Schema::table('log_stock', function($table) {
           $table->foreign('id_producto')->references('id_producto')->on('producto');
           $table->foreign('id_user')->references('id')->on('users');
       });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('log_stock');
    }
}
