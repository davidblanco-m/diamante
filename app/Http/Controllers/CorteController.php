<?php

namespace App\Http\Controllers;

use App\Caja;
use App\Corte;
use Auth;
use Illuminate\Http\Request;

class CorteController extends Controller{

    public function __construct(){
        $this->middleware('auth');
    }
    
    public function corte(){
        return view('corte.corte');
    }

    public function getCorte(){
        return Corte::
            where('id_user', Auth::id())
            ->whereNull('fecha_cerrar')
            ->first();
    }

    public function getCajaList(){
        return Caja::where('status', true)->orderBy('nombre', 'DESC')->get();
    }

    public function insertCorte(){
        $corte              = request('corte');
        $corte['id_user']   = Auth::id();
        Corte::create($corte);
    }

}
