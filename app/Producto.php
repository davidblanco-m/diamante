<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Producto extends Model{
    protected $table 		= 'producto';
	protected $primaryKey 	= 'id_producto';
    protected $fillable 	= ['nombre', 'descripcion', 'precio', 'maneja_stock', 'cbarra', 'status', 'id_marca'];

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }

    public function producto_stock_list(){
        return $this->hasMany('App\ProductoStock', 'id_producto', 'id_producto');
    }
}
