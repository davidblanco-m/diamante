<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class PagoMarca extends Model{
    protected $table 		= 'pago_marca';
	protected $primaryKey 	= 'id_pago_marca';
    protected $fillable 	= ['efectivo', 'tarjeta', 'total', 'id_pago', 'id_marca'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function pago(){
        return $this->belongsTo('App\Pago', 'id_pago', 'id_pago');
    }

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }
}
