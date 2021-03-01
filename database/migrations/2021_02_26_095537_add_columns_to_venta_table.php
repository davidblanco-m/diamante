<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnsToVentaTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('venta', function (Blueprint $table) {
            $table->unsignedBigInteger('id_mensualidad')->nullable()->after('tipo');;
            $table->unsignedBigInteger('id_membresia')->nullable()->after('tipo');;
        });

        Schema::table('venta', function($table) {
           $table->foreign('id_mensualidad')->references('id_mensualidad')->on('mensualidad');
           $table->foreign('id_membresia')->references('id_membresia')->on('membresia');
       });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('venta', function (Blueprint $table) {
            $table->dropColumn('id_mensualidad');
            $table->dropColumn('id_membresia');
        });
    }
}
