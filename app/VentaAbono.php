<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class VentaAbono extends Model{
    protected $table 		= 'venta_abono';
	protected $primaryKey 	= 'id_venta_abono';
    protected $fillable 	= ['id_venta', 'descripcion', 'tipo', 'importe', 'naturaleza'];

    public function venta(){
        return $this->belongsTo('App\Venta', 'id_venta', 'id_venta');
    }
}
