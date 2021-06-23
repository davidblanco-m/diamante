<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Actividad extends Model{
    protected $table 		= 'actividad';
	protected $primaryKey 	= 'id_actividad';
    protected $fillable 	= ['id_usuario', 'id_usuario_creado', 'fecha', 'descripcion', 'comentarios', 'realizado', 'fecha_realizado'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function usuario(){
        return $this->belongsTo('App\Marca', 'id_usuario', 'id_usuario');
    }

    public function usuarioCreado(){
        return $this->belongsTo('App\Usuario', 'id_usuario', 'id_usuario_creado');
    }
}
