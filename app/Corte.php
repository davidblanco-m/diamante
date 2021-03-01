<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Corte extends Model{
	protected $table 		= 'corte';
	protected $primaryKey 	= 'id_corte';
    protected $fillable 	= ['id_caja', 'id_usuario', 'fecha_abrir', 'fecha_cerrar', 'cantidad_inicial'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }
}
