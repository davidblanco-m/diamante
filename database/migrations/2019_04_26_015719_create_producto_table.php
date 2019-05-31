<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateProductoTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('producto', function (Blueprint $table) {
            $table->bigIncrements('id_producto');
            $table->unsignedBigInteger('id_tipoproducto');
            $table->unsignedBigInteger('id_marca');
            $table->string('nombre');
            $table->string('descripcion');
            $table->decimal('precio', 20, 2);
            $table->string('imagen_url')->nullable();
            $table->tinyInteger('status')->default('0');
            $table->timestamps();
        });

        Schema::table('producto', function($table) {
           $table->foreign('id_tipoproducto')->references('id_tipoproducto')->on('tipoproducto');
           $table->foreign('id_marca')->references('id_marca')->on('marca');
       });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('producto');
    }
}
