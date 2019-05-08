<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateCorteTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('corte', function (Blueprint $table) {
            $table->bigIncrements('id_corte');
            $table->unsignedBigInteger('id_caja');
            $table->unsignedBigInteger('id_user');
            $table->timestamp('fecha_abrir')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->timestamp('fecha_cerrar')->nullable();
            $table->decimal('cantidad_inicial', 20, 2)->nullable();
            $table->timestamps();
        });

        Schema::table('corte', function($table) {
           $table->foreign('id_caja')->references('id_caja')->on('caja');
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
        Schema::dropIfExists('corte');
    }
}
