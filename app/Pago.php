<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Pago extends Model{
    protected $table 		= 'pago';
	protected $primaryKey 	= 'id_pago';
    protected $fillable 	= ['descripcion', 'fecha_inicial', 'fecha_final'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }
}
