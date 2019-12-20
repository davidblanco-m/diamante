<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Marca;
use App\Pago;
use App\PagoMarca;
use App\Mensualidad;
use Carbon\Carbon;
use Carbon\CarbonPeriod;
use DB;

class ReporteMarcasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin');
    }

    public function reporte_marcas(){
        return view('reporte_marcas.reporte_marcas');
    }

    public function getMarcaList(){
        $marcaList      = Marca::where('status', true)->orderBy('marca')->get();

    /* AGREGAR PAGOS A LA LISTA DE MARCAS */

        $pagoList       = Pago::orderBy('fecha_inicial', 'DESC')->take(5)->get(); // trae las ultimas 5 fechas de pago
        $pagoMarcaList  = PagoMarca::whereIn('id_pago', $pagoList->pluck('id_pago'))->with('pago')->get(); // trae todos los pagos realizados en las ultimas 5 fechas de pago
        $cont           = 0;

        foreach ($pagoList as $row_pago) {
        	$marcas_con_venta = $this->get_marcas_con_venta($row_pago->fecha_inicial, $row_pago->fecha_final); // marcas que tuvieron venta en la fecha de pago actual

            foreach ($marcaList as $row_marca) {
                $cont++;

            	$pagado 	= $this->esta_pagado($row_marca->id_marca, $row_pago->id_pago, $pagoMarcaList);
            	$status 	= '';

	            if($pagado){
	                $status = 'pagado';
	            }else{

	            	if($this->tiene_venta($row_marca->id_marca, $marcas_con_venta)){
	            		$status = 'no_pagado';
	            	}else{
	            		$status = 'sin_venta';
	            	}

	            }

	            $pagos 		= isset($row_marca->pagos) ? $row_marca->pagos : [];
            	$pagos[] 	= [
				                'id'            => $cont,
				                'descripcion'   => $row_pago->descripcion,
				                'status'        => $status,
				            ];
	            $row_marca->pagos = $pagos;
            }
        }

    /* AGREGAR MENSUALIDADES A LA LISTA DE MARCAS */    

    $months             = $this->get_months(); // trae los últimos 5 meses
    $mensualidadList    = Mensualidad::whereIn('fecha', $months)->with('marca')->get(); // trae todos las mensualidades realizadas en los ultimos 5 meses
    $cont               = 0;

    foreach ($months as $month) {
        
        foreach ($marcaList as $row_marca) {
            $cont++;

            $pagado     = $this->mensualidad_pagada($row_marca->id_marca, $month, $mensualidadList);
            $status     = '';

            if($pagado){
                $status = 'pagado';
            }else{

                if($this->ya_le_toca_pagar($month, $row_marca->created_at)){
                    $status = 'no_pagado';
                }else{
                    $status = 'aun_no_le_toca';
                }

            }

            $mensualidades      = isset($row_marca->mensualidades) ? $row_marca->mensualidades : [];
            $mensualidades[]    = [
                                    'id'            => $cont, 
                                    'descripcion'   => $month,
                                    'status'        => $status,
                                ];
            $row_marca->mensualidades = $mensualidades;
        }

    }

    /* RETURN */

        return $marcaList;
    }

/* ====================================================================== *
        FUNCIONES PARA AGREGAR PAGOS A LAS MARCAS
 * ====================================================================== */   

    public function esta_pagado($id_marca, $id_pago, $pagoMarcaList){
        $found = false;
        foreach ($pagoMarcaList as $row) {
            if($row->id_pago == $id_pago && $row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

    public function get_marcas_con_venta($from, $till){
        $from_date = Carbon::parse($from)->startOfDay();
        $till_date = Carbon::parse($till)->endOfDay();

        $output = DB::select("
            select 
				p.id_marca
			from 
				venta_cargo vc
				left join producto p        on p.id_producto = vc.id_producto
				left join venta v           on v.id_venta = vc.id_venta
            where v.fecha between ? and ?
			group by p.id_marca
        ", [$from_date, $till_date]);

        return $output;
    }

    public function tiene_venta($id_marca, $marcas_con_venta){
    	$found = false;
        foreach ($marcas_con_venta as $row) {
            if($row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

/* ====================================================================== *
        FUNCIONES PARA AGREGAR LAS MENSUALIDADES A LAS MARCAS
 * ====================================================================== */       

    public function get_months(){
        $months = [];
        
        foreach (CarbonPeriod::create(Carbon::parse('2019-11-01'), '1 month', Carbon::today()) as $month) {
            array_unshift($months, $month->format('Y-m-d'));
        }

        return array_slice($months, 0, 5);
    }

    public function mensualidad_pagada($id_marca, $fecha, $mensualidadList){
        $found = false;
        foreach ($mensualidadList as $row) {
            if($row->fecha == $fecha && $row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

    public function ya_le_toca_pagar($month, $fecha_ingreso){
        $output = false;

        if(Carbon::parse($month)->format('Y-m') === Carbon::today()->format('Y-m')){ // si es el mes actual revisar si ya le toca pagar
        
            if( (float)Carbon::today()->format('d') >= (float)Carbon::parse($fecha_ingreso)->format('d') ){
                $output = true;
            }else{
                $output = false;
            }


        }else{ // si no es el mes actual, entonces definitivamente tiene que pagar
            
            if(Carbon::parse($month)->gte(Carbon::parse($fecha_ingreso)->firstOfMonth())){ // revisar si el mes es mayor o igual al mes en el que ingresó (luego sale que debe meses en los que aun no entraba a la tienda)
                $output = true;    
            }else{
                $output = false;
            }
            
        }

        return $output;
    }

}

