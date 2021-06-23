<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateActividadTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(){
        Schema::create('actividad', function (Blueprint $table) {
            $table->bigIncrements('id_actividad');
            $table->unsignedBigInteger('id_usuario');
            $table->unsignedBigInteger('id_usuario_creado');
            $table->date('fecha');
            $table->string('descripcion');
            $table->string('comentarios');
            $table->tinyInteger('realizado')->default('0');
            $table->timestamp('fecha_realizado')->nullable();
            $table->timestamps();
        });

        Schema::table('actividad', function($table) {
           $table->foreign('id_usuario')->references('id_usuario')->on('usuario');
           $table->foreign('id_usuario_creado')->references('id_usuario')->on('usuario');
       });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('actividad');
    }
}
