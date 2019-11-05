<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Mensualidad extends Model{
    protected $table 		= 'mensualidad';
	protected $primaryKey 	= 'id_mensualida';
    protected $fillable 	= ['id_marca', 'plan', 'mensualidad', 'fecha'];

    public function marca(){
        return $this->belongsTo('App\Marca', 'id_marca', 'id_marca');
    }
}
