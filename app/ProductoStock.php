<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class ProductoStock extends Model{
    protected $table 		= 'producto_stock';
	protected $primaryKey 	= 'id_producto_stock';
	protected $fillable 	= ['id_producto', 'cbarra'];

	public function producto(){
        return $this->belongsTo('App\Producto', 'id_producto', 'id_producto');
    }
}
