<?php

namespace App\Http\Controllers;

use App\Tipoproducto;
use Illuminate\Http\Request;

class TiposproductosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }
    
    public function tiposproductos(){
        return view('tiposproductos.tiposproductos');
    }

    public function getTipoproductoList(){
        return Tipoproducto::where('status', request('status'))->orderBy('nombre', 'DESC')->get();
    }
    
    public function insertTipoproducto(){
        Tipoproducto::create(request('tipoproducto'));
    }

    public function getTipoproducto(){
        return Tipoproducto::find(request('id_tipoproducto'));
    }

    public function updateTipoproducto(){
        return Tipoproducto::where('id_tipoproducto', request('tipoproducto')['id_tipoproducto'])->update(request('tipoproducto'));
    }

    public function deleteTipoproducto(){
        return Tipoproducto::where('id_tipoproducto', request('id_tipoproducto'))->delete();
    }

}
