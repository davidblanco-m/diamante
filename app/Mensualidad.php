<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use DateTimeInterface;

class Mensualidad extends Model{
    protected $table 		= 'mensualidad';
	protected $primaryKey 	= 'id_mensualidad';
    protected $fillable 	= ['id_marca', 'plan', 'mensualidad', 'fecha'];

    protected function serializeDate(DateTimeInterface $date){
        return $date->format('Y-m-d H:i:s');
    }

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }
}
