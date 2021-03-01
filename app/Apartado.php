<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Apartado extends Model{
    protected $table 		= 'apartado';
	protected $primaryKey 	= 'id_apartado';
    protected $fillable 	= ['id_marca', 'producto', 'precio', 'dejo', 'cliente', 'celular_pais', 'celular', 'comentarios', 'vencimiento', 'tipo', 'status', 'id_usuario'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }

    public function usuario(){
        return $this->belongsTo('App\Usuario', 'id_usuario', 'id_usuario');
    }
}
