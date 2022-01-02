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
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }
    
    public function corte(){
        return view('corte.corte');
    }

    public function getInitData(){
        $corteList = Corte::orderBy('id_corte', 'desc')->take(40)->get();

        return [
            'corteAbierto'      => Corte::whereNull('fecha_cerrar')->first(),
            'currentCorte'      => count($corteList) > 0 ? $corteList[0] : '',
            'corteList'         => $corteList,
        ];
    }

    public function getData(){
        $id_corte = request('id_corte');
        
        return [
            'ventaCargoList'    => VentaCargo
                                    ::whereHas('venta', function($q) use($id_corte) { 
                                        $q->where('id_corte', '=', $id_corte); 
                                    })
                                    ->with('producto.marca')
                                    ->with('venta')
                                    ->with('venta.usuario_atencion')
                                    ->get(),
            'ventaAbonoList'    => VentaAbono
                                    ::whereHas('venta', function($q) use($id_corte) { 
                                        $q->where('id_corte', '=', $id_corte); 
                                    })
                                    ->with('venta')
                                    ->get()
        ];
    }

    public function insertCorte(){
        //$corte = Corte::where('id_usuario', Auth::id())->whereNull('fecha_cerrar')->first();
        $corte = Corte::whereNull('fecha_cerrar')->first();

        if(!$corte){
            $corte                  = request('corte');
            $corte['id_usuario']       = Auth::id();
            $corte['fecha_abrir']   = Carbon::now();
            Corte::create($corte);
        }
    }

    public function cerrarCorte(){
        //$corte = Corte::where('id_usuario', Auth::id())->whereNull('fecha_cerrar')->first();
        $corte = Corte::where('id_corte', request('id_corte'))->first();

        $corte->fecha_cerrar = Carbon::now();

        $corte->update();
    }

}
