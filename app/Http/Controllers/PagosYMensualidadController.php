<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Pago;
use App\Marca;
use App\PagoMarca;
use App\Mensualidad;
use App\Membresia;
use DB;
use Carbon\Carbon;
use Carbon\CarbonPeriod;

class PagosYMensualidadController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin');
    }
    
    public function pagos_y_mensualidad(){
        return view('pagos_y_mensualidad.pagos_y_mensualidad');
    }

    public function getData(){
        $months = [];
        foreach (CarbonPeriod::create(Carbon::parse('2019-11-01'), '1 month', Carbon::today()) as $month) {
            array_unshift($months, $month->format('Y-m-d'));
        }

        return [
            'marcaList'         => Marca::where('status', true)->orderBy('marca', 'ASC')->get(),
            'pagoList'          => Pago::orderBy('fecha_inicial', 'DESC')->get(),
            'monthList'         => $months,
        ];
    }

/* ====================================================================== *
        MARCA RESUMEN (DE PAGOS Y MENSUALIDAD)
 * ====================================================================== */     

    public function getMarcaResumen(){
        $marca          = Marca::find(request('id_marca'));
        $id_marca       = request('id_marca');

    /* TRAE LOS 5 ULTIMOS PAGOS */

        $pagoList       = Pago::orderBy('fecha_inicial', 'DESC')->take(5)->get(); // trae las ultimas 5 fechas de pago
        $pagoMarcaList  = PagoMarca:: 
                            whereIn('id_pago', $pagoList->pluck('id_pago'))
                            ->whereHas('marca', function($q) use($id_marca) { 
                                $q->where('id_marca', '=', $id_marca); 
                            })
                            ->with('pago')
                            ->get(); // trae todos los pagos realizados en las ultimas 5 fechas de pago
        
        $cont           = 0;
        $pagos          = [];
        foreach ($pagoList as $row_pago) {
            $cont++;

            $marcas_con_venta   = pagos_hlpr_get_marcas_con_venta($row_pago->fecha_inicial, $row_pago->fecha_final); // marcas que tuvieron venta en la fecha de pago actual
            $pagos[]            = pagos_hlpr_get_pago($cont, $id_marca, $row_pago, $pagoMarcaList, $marcas_con_venta);
        }

    /* TRAER MENSUALIDADES */    

        $months             = mensualidad_hlpr_get_months(); // trae los últimos 5 meses
        $mensualidadList    = Mensualidad::
                                whereIn('fecha', $months)
                                ->whereHas('marca', function($q) use($id_marca) { 
                                    $q->where('id_marca', '=', $id_marca); 
                                })
                                ->with('marca')
                                ->get(); // trae todos las mensualidades realizadas en los ultimos 5 meses
        
        $cont               = 0;
        $mensualidades      = [];
        foreach ($months as $month) {
            $cont++;

            $mensualidades[] = mensualidad_hlpr_get_mensualidad($cont, $id_marca, $marca['created_at'], $month, $mensualidadList);
        }

    /* TRAER MEMBRESIAS */    

        $months_membresia   = membresia_hlpr_get_months($marca['created_at']); // trae los últimos 5 membresias
        $membresiaList      = Membresia::
                                whereIn('fecha', $months_membresia)
                                ->whereHas('marca', function($q) use($id_marca) { 
                                    $q->where('id_marca', '=', $id_marca); 
                                })
                                ->with('marca')
                                ->get(); // trae todos las mensualidades realizadas en los ultimos 5 meses
        
        $cont               = 0;
        $membresias      = [];
        foreach ($months_membresia as $month) {
            $cont++;

            $membresias[] = membresia_hlpr_get_membresia($cont, $id_marca, $marca['created_at'], $month, $membresiaList);
        }    

    /* RETURN */

        return [
            'pagos'             => $pagos,
            'mensualidades'     => $mensualidades,
            'membresias'        => $membresias,
        ];
    }


/* ====================================================================== *
        PAGOS
 * ====================================================================== */        

    public function getPagoMarca(){
        $test = PagoMarca::where('id_pago', request('id_pago'))->where('id_marca', request('id_marca'))->with('marca')->with('pago')->first();
        if($test){ // revisar si el pago ya existe
            return $test;
        }else{
            return '';
        }
    }

    public function getVenta(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        $output = DB::select("
            select 
                p.id_producto,
                vc.nombre,
                exists(select tipo from venta_abono where id_venta = vc.id_venta and tipo = 'tarjeta' limit 1) as tarjeta,
                /*count(*) as cantidad,*/
                sum( if(vc.naturaleza='C', 1, -1) * (cantidad) ) as cantidad,
                sum( if(vc.naturaleza='C', 1, -1) * (importe-descuento) ) as importe
            from 
                venta_cargo vc
                left join producto p        on p.id_producto = vc.id_producto
                left join venta v           on v.id_venta = vc.id_venta
            where v.fecha between ? and ?
            and p.id_marca = ?
            group by id_producto, tarjeta
        ", [$from_date, $till_date, request('id_marca')]);

        return $output;
    }

    public function pagar(){
        $pago_marca = request('pago_marca');

        $test = PagoMarca::where('id_pago', $pago_marca['id_pago'])->where('id_marca', $pago_marca['id_marca'])->first();
        if($test){ // revisar si el pago ya existe
            return "Este pagó ya fue realizado anteriormente";
        }else{
            PagoMarca::create($pago_marca);
        }
    }

/* ====================================================================== *
        PAGO (GET, ADD, DELETE)
 * ====================================================================== */    

    public function getPagoList(){
    	return Pago::orderBy('fecha_inicial', 'DESC')->limit(10)->get();
    }

    public function deletePago(){
        Pago::where('id_pago', request('id_pago'))->delete();

        return $this->getPagoList();
    }

    public function insertPago(){
        Pago::create(request('pago'));

        return $this->getPagoList();
    }

/* ====================================================================== *
        MENSUALIDAD
 * ====================================================================== */    

    public function getMensualidad(){
        $mensualidad = Mensualidad::where('fecha', request('fecha'))->where('id_marca', request('id_marca'))->with('marca')->first();

        if(!$mensualidad){ // revisar si el pago ya existe
            $mensualidad = '';
        }

         return [
            'mensualidad'   => $mensualidad,
            'marca'         => Marca::find(request('id_marca'))
        ];
    }

    public function pagarMensualidad(){
        $mensualidad = request('mensualidad');

        $test = Mensualidad::where('fecha', request('fecha'))->where('id_marca', $mensualidad['id_marca'])->first();
        if($test){ // revisar si el pago ya existe
            return "Este pagó ya fue realizado anteriormente";
        }else{
            Mensualidad::create($mensualidad);

            // Se debe hacer el ajuste al pagar la mensualidad 
            $marca = Marca::find($mensualidad['id_marca']);
            if(!$marca->ajuste){
                $marca->ajuste = true;
                $marca->save();
            }
        }
    }

/* ====================================================================== *
        MEMBRESIA
 * ====================================================================== */    

    public function getMembresia(){
        $membresia = Membresia::where('fecha', request('fecha'))->where('id_marca', request('id_marca'))->with('marca')->first();

        if(!$membresia){ // revisar si el pago ya existe
            $membresia = '';
        }

         return [
            'membresia'   => $membresia,
            'marca'         => Marca::find(request('id_marca'))
        ];
    }

    public function pagarMembresia(){
        $membresia = request('membresia');

        $test = Membresia::where('fecha', request('fecha'))->where('id_marca', $membresia['id_marca'])->first();
        if($test){ // revisar si el pago ya existe
            return "Este pagó ya fue realizado anteriormente";
        }else{
            Membresia::create($membresia);
        }
    }    

}
