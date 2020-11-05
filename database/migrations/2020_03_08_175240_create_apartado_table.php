<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateApartadoTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('apartado', function (Blueprint $table) {
            $table->bigIncrements('id_apartado');
            $table->unsignedBigInteger('id_marca');
            $table->string('producto');
            $table->decimal('precio', 20, 2);    
            $table->decimal('dejo', 20, 2);    
            $table->string('cliente');   
            $table->string('celular_pais');
            $table->string('celular');
            $table->string('comentarios')->nullable();
            $table->timestamp('vencimiento')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->string('tipo');
            $table->string('status')->default('activo');
            $table->unsignedBigInteger('id_user');
            $table->timestamps();
        });

        Schema::table('apartado', function($table) {
           $table->foreign('id_user')->references('id')->on('users');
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
        Schema::dropIfExists('apartado');
    }
}
