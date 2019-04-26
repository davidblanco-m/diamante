<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Producto extends Model{
    protected $table 		= 'producto';
	protected $primaryKey 	= 'id_producto';
    protected $fillable 	= ['nombre', 'descripcion', 'precio'];
}
