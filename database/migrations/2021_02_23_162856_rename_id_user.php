<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RenameIdUser extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(){
        Schema::table('apartado', function(Blueprint $table) {
            $table->renameColumn('id_user', 'id_usuario');
        });

        Schema::table('corte', function(Blueprint $table) {
            $table->renameColumn('id_user', 'id_usuario');
        });

        Schema::table('log_cargo', function(Blueprint $table) {
            $table->renameColumn('id_user', 'id_usuario');
        });

        Schema::table('log_stock', function(Blueprint $table) {
            $table->renameColumn('id_user', 'id_usuario');
        });

        Schema::table('venta', function(Blueprint $table) {
            $table->renameColumn('id_user', 'id_usuario');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down(){
        Schema::table('apartado', function(Blueprint $table) {
            $table->renameColumn('id_usuario', 'id_user');
        });

        Schema::table('corte', function(Blueprint $table) {
            $table->renameColumn('id_usuario', 'id_user');
        });

        Schema::table('log_cargo', function(Blueprint $table) {
            $table->renameColumn('id_usuario', 'id_user');
        });

        Schema::table('log_stock', function(Blueprint $table) {
            $table->renameColumn('id_usuario', 'id_user');
        });

        Schema::table('venta', function(Blueprint $table) {
            $table->renameColumn('id_usuario', 'id_user');
        });
    }
}
