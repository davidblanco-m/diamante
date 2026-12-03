<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Venta extends Model
{
    protected $table 		= 'venta';
    protected $primaryKey 	= 'id_venta';
    protected $fillable 	= ['id_corte', 'id_usuario', 'fecha', 'tipo', 'id_mensualidad', 'id_membresia', 'devuelta', 'id_venta_devuelta', 'id_usuario_atencion', 'telefono_cliente'];

    protected function serializeDate(DateTimeInterface $date)
    {
        return $date->format('Y-m-d H:i:s');
    }

    public function corte()
    {
        return $this->belongsTo('App\Corte', 'id_corte', 'id_corte');
    }

    public function usuario()
    {
        return $this->belongsTo('App\Usuario', 'id_usuario', 'id_usuario');
    }

    public function usuario_atencion()
    {
        return $this->belongsTo('App\Usuario', 'id_usuario_atencion', 'id_usuario');
    }

    public function venta_cargo_list()
    {
        return $this->hasMany('App\VentaCargo', 'id_venta', 'id_venta');
    }

    public function venta_abono_list()
    {
        return $this->hasMany('App\VentaAbono', 'id_venta', 'id_venta');
    }
}
