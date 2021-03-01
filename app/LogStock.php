<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class LogStock extends Model{
	protected $table 		= 'log_stock';
	protected $primaryKey 	= 'id_log_stock';
    protected $fillable 	= ['id_producto', 'id_usuario', 'transaccion', 'descripcion', 'cbarra'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function producto(){
        return $this->belongsTo('App\Producto', 'id_producto', 'id_producto');
    }

    public function usuario(){
        return $this->belongsTo('App\Usuario', 'id_usuario', 'id_usuario');
    }
}
