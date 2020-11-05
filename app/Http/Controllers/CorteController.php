<?php

namespace App\Http\Controllers;

use App\Corte;
use App\Venta;
use App\VentaCargo;
use App\VentaAbono;
use Auth;
use DateTime;
use Carbon\Carbon;
use Illuminate\Http\Request;

class CorteController extends Controller{

    public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin,cajero,cajero-admin');
    }
    
    public function corte(){
        return view('corte.corte');
    }

    public function getData(){
        //$corte      = Corte::where('id_user', Auth::id())->whereNull('fecha_cerrar')->first();
        $corte      = Corte::whereNull('fecha_cerrar')->first();
        $id_corte   = $corte ? $corte->id_corte : '';

        return [
            'corte'             => $corte,
            'ventaCargoList'    => VentaCargo
                                    ::whereHas('venta', function($q) use($id_corte) { 
                                        $q->where('id_corte', '=', $id_corte); 
                                    })
                                    ->with('producto.marca')
                                    ->with('venta')
                                    ->get(),
            'ventaAbonoList'    => VentaAbono
                                    ::whereHas('venta', function($q) use($id_corte) { 
                                        $q->where('id_corte', '=', $id_corte); 
                                    })
                                    ->get()
        ];
    }

    public function insertCorte(){
        //$corte = Corte::where('id_user', Auth::id())->whereNull('fecha_cerrar')->first();
        $corte = Corte::whereNull('fecha_cerrar')->first();

        if(!$corte){
            $corte                  = request('corte');
            $corte['id_user']       = Auth::id();
            $corte['fecha_abrir']   = Carbon::now();
            Corte::create($corte);
        }
    }

    public function cerrarCorte(){
        //$corte = Corte::where('id_user', Auth::id())->whereNull('fecha_cerrar')->first();
        $corte = Corte::whereNull('fecha_cerrar')->first();

        $corte->fecha_cerrar = Carbon::now();

        $corte->update();
    }

}
