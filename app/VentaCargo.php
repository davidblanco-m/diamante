<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class VentaCargo extends Model{
    protected $table 		= 'venta_cargo';
	protected $primaryKey 	= 'id_venta_cargo';
    protected $fillable 	= ['id_venta', 'id_producto', 'tipo', 'cbarra', 'nombre', 'descripcion', 'descripcion_descuento', 'cantidad', 'importe', 'descuento', 'naturaleza'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function venta(){
        return $this->belongsTo('App\Venta', 'id_venta', 'id_venta');
    }

    public function producto(){
        return $this->belongsTo('App\Producto', 'id_producto', 'id_producto');
    }
}
