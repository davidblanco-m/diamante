<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Tipoproducto extends Model{
    protected $table 		= 'tipoproducto';
	protected $primaryKey 	= 'id_tipoproducto';
    protected $fillable 	= ['nombre'];
}
