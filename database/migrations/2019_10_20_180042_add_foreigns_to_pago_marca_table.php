<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class AddForeignsToPagoMarcaTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('pago_marca', function($table) {
           $table->foreign('id_pago')->references('id_pago')->on('pago');
           $table->foreign('id_marca')->references('id_marca')->on('marca');
       });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down(){
    }
}
