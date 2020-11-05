<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class MarcaDescuento extends Model{
    protected $table 		= 'marca_descuento';
	protected $primaryKey 	= 'id_marca_descuento';
    protected $fillable 	= ['id_marca', 'descripcion', 'descuento', 'tipo_descuento'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }
}
