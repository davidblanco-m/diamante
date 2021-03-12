<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Marca extends Model{
	protected $table 		= 'marca';
	protected $primaryKey 	= 'id_marca';
    protected $fillable 	= ['marca', 'nombre_responsable', 'fecha_nacimiento', 'lugar_nacimiento', 'celular_pais', 'celular', 'email', 'status', 'ajuste', 'comision_efectivo', 'comentarios', 'plan', 'mensualidad', 'puntodiamante'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }
}
