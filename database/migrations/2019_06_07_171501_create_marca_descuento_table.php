<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateMarcaDescuentoTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('marca_descuento', function (Blueprint $table) {
            $table->bigIncrements('id_marca_descuento');
            $table->unsignedBigInteger('id_marca');
            $table->string('descripcion');
            $table->decimal('descuento', 20, 2);
            $table->string('tipo_descuento');
            $table->timestamps();
        });

        Schema::table('marca_descuento', function($table) {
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
        Schema::dropIfExists('marca_descuento');
    }
}
