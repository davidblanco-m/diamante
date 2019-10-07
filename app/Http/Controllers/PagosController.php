<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Pago;
use App\Marca;
use App\PagoMarca;
use DB;
use Carbon\Carbon;

class PagosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin');
    }
    
    public function pagos(){
        return view('pagos.pagos');
    }

    public function getData(){
        return [
            'marcaList'         => Marca::where('status', true)->orderBy('marca', 'DESC')->get(),
            'pagoList'          => Pago::orderBy('fecha_inicial', 'DESC')->get(),
        ];
    }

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
        PAGOS (GET, ADD, DELETE)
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

}
