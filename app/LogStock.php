<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class LogStock extends Model{
	protected $table 		= 'log_stock';
	protected $primaryKey 	= 'id_log_stock';
    protected $fillable 	= ['id_producto', 'id_user', 'transaccion', 'descripcion', 'cbarra'];

    public function producto(){
        return $this->belongsTo('App\Producto', 'id_producto', 'id_producto');
    }

    public function user(){
        return $this->belongsTo('App\User', 'id_user', 'id');
    }
}
