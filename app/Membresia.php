<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Membresia extends Model{
    protected $table 		= 'membresia';
	protected $primaryKey 	= 'id_membresia';
    protected $fillable 	= ['id_marca', 'membresia', 'fecha'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }
}
