<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Corte extends Model{
	protected $table 		= 'corte';
	protected $primaryKey 	= 'id_corte';
    protected $fillable 	= ['id_caja', 'id_user', 'fecha_abrir', 'fecha_cierre', 'cantidad_inicial'];
}
