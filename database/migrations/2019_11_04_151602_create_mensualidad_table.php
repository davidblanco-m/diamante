<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateMensualidadTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(){
        Schema::create('mensualidad', function (Blueprint $table) {
            $table->bigIncrements('id_mensualidad');
            $table->unsignedBigInteger('id_marca');
            $table->string('plan');
            $table->string('mensualidad');
            $table->date('fecha');
            $table->timestamps();
        });

        Schema::table('mensualidad', function($table) {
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
        Schema::dropIfExists('mensualidad');
    }
}
