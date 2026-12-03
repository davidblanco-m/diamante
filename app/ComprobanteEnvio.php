<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class ComprobanteEnvio extends Model
{
    protected $table        = 'comprobante_envio';
    protected $primaryKey   = 'id_comprobante_envio';
    protected $fillable     = ['id_venta', 'id_usuario', 'telefono', 'mensaje'];

    protected function serializeDate(DateTimeInterface $date)
    {
        return $date->format('Y-m-d H:i:s');
    }

    public function venta()
    {
        return $this->belongsTo('App\Venta', 'id_venta', 'id_venta');
    }

    public function usuario()
    {
        return $this->belongsTo('App\Usuario', 'id_usuario', 'id_usuario');
    }
}
