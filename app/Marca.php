<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Marca extends Model{
	protected $table 		= 'marca';
	protected $primaryKey 	= 'id_marca';
    protected $fillable 	= ['marca', 'nombre_responsable', 'fecha_nacimiento', 'lugar_nacimiento', 'celular_pais', 'celular', 'email', 'status', 'ajuste', 'comentarios', 'plan', 'mensualidad'];
}
