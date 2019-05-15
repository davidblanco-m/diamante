<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\VentaCargo;

class ReporteVentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }

    public function reporte_ventas(){
        return view('reporte_ventas.reporte_ventas');
    }

    public function getVentaCargoList(){
        return VentaCargo
        		::whereHas('venta', function($q) { 
                	//$q->where('id_corte', '=', $id_corte); 
                })
                ->with('producto.marca')
                ->with('venta')
                ->get();
    }

}
