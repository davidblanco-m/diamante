<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class ProductoStock extends Model{
    protected $table 		= 'producto_stock';
	protected $primaryKey 	= 'id_producto_stock';
	protected $fillable 	= ['id_producto', 'cbarra'];

	protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

	public function producto(){
        return $this->belongsTo('App\Producto', 'id_producto', 'id_producto');
    }
}
