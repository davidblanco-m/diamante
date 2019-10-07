<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class PagoMarca extends Model{
    protected $table 		= 'pago_marca';
	protected $primaryKey 	= 'id_pago_marca';
    protected $fillable 	= ['efectivo', 'tarjeta', 'total', 'id_pago', 'id_marca'];

    public function pago(){
        return $this->belongsTo('App\Pago', 'id_pago', 'id_pago');
    }

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }
}
