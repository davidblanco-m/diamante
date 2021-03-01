<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class LogCargo extends Model{
    protected $table 		= 'log_cargo';
	protected $primaryKey 	= 'id_log_cargo';
    protected $fillable 	= ['id_log_cargo', 'id_corte', 'id_producto_stock', 'id_producto', 'cbarra', 'nombre', 'descripcion', 'precio', 'id_usuario'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function corte(){
        return $this->belongsTo('App\Corte', 'id_corte', 'id_corte');
    }

    public function producto(){
        return $this->belongsTo('App\Producto', 'id_producto', 'id_producto');
    }

    public function usuario(){
        return $this->belongsTo('App\Usuario', 'id_usuario', 'id_usuario');
    }
}
