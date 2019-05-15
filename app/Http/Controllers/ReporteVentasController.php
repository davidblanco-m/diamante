<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\VentaCargo;
use DB;
use Carbon\Carbon;

class ReporteVentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }

    public function reporte_ventas(){
        return view('reporte_ventas.reporte_ventas');
    }

    public function getVentaPorMarca(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        return VentaCargo::select('producto.id_marca', 'marca.marca', DB::raw('count(*) as cantidad'), DB::raw('sum(importe) as importe'))
                ->leftJoin('producto', 'producto.id_producto', '=', 'venta_cargo.id_producto')
                ->leftJoin('marca', 'marca.id_marca', '=', 'producto.id_marca')
                ->whereHas('venta', function($q) use($from_date, $till_date) { 
                    $q->whereBetween('fecha', [$from_date, $till_date]);
                })
                ->groupBy('producto.id_marca')
                ->get();
    }

    public function getVentaMarca(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        return VentaCargo::select('producto.id_producto', 'producto.nombre', DB::raw('count(*) as cantidad'), DB::raw('sum(importe) as importe'))
                ->leftJoin('producto', 'producto.id_producto', '=', 'venta_cargo.id_producto')
                ->where('producto.id_marca', request('id_marca'))
                ->whereHas('venta', function($q) use($from_date, $till_date) { 
                    $q->whereBetween('fecha', [$from_date, $till_date]);
                })
                ->groupBy('id_producto')
                ->get();   
    }

    public function getVentaMarcaDetalle(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        return VentaCargo::
                whereHas('producto', function($q) { 
                    $q->where('id_marca', '=', request('id_marca')); 
                    $q->where('id_producto', '=', request('id_producto')); 
                })
                ->whereHas('venta', function($q) use($from_date, $till_date) { 
                    $q->whereBetween('fecha', [$from_date, $till_date]);
                })
                ->with('venta')
                ->with('producto')
                ->get();    
    }

}
