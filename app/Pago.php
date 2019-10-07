<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Pago extends Model{
    protected $table 		= 'pago';
	protected $primaryKey 	= 'id_pago';
    protected $fillable 	= ['descripcion', 'fecha_inicial', 'fecha_final'];
}
