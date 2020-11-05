<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateProductoStockTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('producto_stock', function (Blueprint $table) {
            $table->bigIncrements('id_producto_stock');
            $table->unsignedBigInteger('id_producto');
            $table->string('cbarra');
            $table->timestamps();
        });

        Schema::table('producto_stock', function($table) {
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
        Schema::dropIfExists('producto_stock');
    }
}
