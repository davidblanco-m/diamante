<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnToVentaCargoTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(){
         Schema::table('venta_cargo', function (Blueprint $table) {
            $table->string('tipo')->default('producto')->after('id_venta');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('venta_cargo', function (Blueprint $table) {
            $table->dropColumn('tipo');
        });
    }
}
