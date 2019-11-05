<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class AddColumnsToMarcaTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(){
        Schema::table('marca', function (Blueprint $table) {
            $table->renameColumn('codigo', 'comentarios');
        });

        Schema::table('marca', function (Blueprint $table) {
            $table->string('comentarios', 800)->change();
        });

        Schema::table('marca', function (Blueprint $table) {
            $table->string('plan')->after('status');
        });

        Schema::table('marca', function (Blueprint $table) {
            $table->string('mensualidad')->after('plan');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('marca', function (Blueprint $table) {
            //
        });
    }
}
