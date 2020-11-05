<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Producto extends Model{
    protected $table 		= 'producto';
	protected $primaryKey 	= 'id_producto';
    protected $fillable 	= ['nombre', 'descripcion', 'precio', 'maneja_stock', 'cbarra', 'status', 'id_marca'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }

    public function producto_stock_list(){
        return $this->hasMany('App\ProductoStock', 'id_producto', 'id_producto');
    }
}
