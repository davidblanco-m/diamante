<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsuarioTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(){
        Schema::rename('users', 'usuario');

        Schema::table('usuario', function(Blueprint $table) {
            $table->renameColumn('id', 'id_usuario');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down(){
        Schema::table('usuario', function(Blueprint $table) {
            $table->renameColumn('id_usuario', 'id');
        });

        Schema::rename('usuario', 'users');
    }
}
