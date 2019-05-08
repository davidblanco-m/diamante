<?php

namespace App\Http\Controllers;

use App\Caja;
use Illuminate\Http\Request;

class CajasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }
    
    public function cajas(){
        return view('cajas.cajas');
    }

    public function getCajaList(){
        return Caja::where('status', request('status'))->orderBy('nombre', 'DESC')->get();
    }
    
    public function insertCaja(){
        Caja::create(request('caja'));
    }

    public function getCaja(){
        return Caja::find(request('id_caja'));
    }

    public function updateCaja(){
        return Caja::where('id_caja', request('caja')['id_caja'])->update(request('caja'));
    }

    public function deleteCaja(){
        return Caja::where('id_caja', request('id_caja'))->delete();
    }

}
