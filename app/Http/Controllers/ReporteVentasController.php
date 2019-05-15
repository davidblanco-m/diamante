<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\VentaCargo;
use DB;

class ReporteVentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }

    public function reporte_ventas(){
        return view('reporte_ventas.reporte_ventas');
    }

    public function getVentaPorMarca(){
        return VentaCargo::select('producto.id_marca', 'marca.marca', DB::raw('count(*) as cantidad'), DB::raw('sum(importe) as importe'))
                ->leftJoin('producto', 'producto.id_producto', '=', 'venta_cargo.id_producto')
                ->leftJoin('marca', 'marca.id_marca', '=', 'producto.id_marca')
                ->groupBy('producto.id_marca')
                ->get();
    }

    public function getVentaMarca(){
        return VentaCargo::select('producto.id_producto', 'producto.nombre', DB::raw('count(*) as cantidad'), DB::raw('sum(importe) as importe'))
                ->leftJoin('producto', 'producto.id_producto', '=', 'venta_cargo.id_producto')
                ->where('producto.id_marca', request('id_marca'))
                ->groupBy('id_producto')
                ->get();   
    }

    public function getVentaMarcaDetalle(){
        return VentaCargo::
                whereHas('producto', function($q) { 
                    $q->where('id_marca', '=', request('id_marca')); 
                    $q->where('id_producto', '=', request('id_producto')); 
                })
                ->with('venta')
                ->with('producto')
                ->get();    
    }

}
