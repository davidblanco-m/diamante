<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Carbon\Carbon;
use DB;

class VentasDelDiaController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin');
    }

    public function ventas_del_dia(){
        return view('ventas_del_dia.ventas_del_dia');
    }

    public function getVentaAbonoList(){
        $from_date = Carbon::parse(request('date'))->startOfDay();
        $till_date = Carbon::parse(request('date'))->endOfDay();

        $output = DB::select("
            select 
                vc.id_venta_cargo,
                p.id_producto,
                p.nombre,
                (vc.importe-vc.descuento) as importe,
                (select marca from marca where id_marca=p.id_marca) as marca,

                va.importe as abono_importe,
                va.tipo as abono_tipo,

                v.fecha as venta_fecha,
                v.id_venta
            from 
                venta_cargo vc
                left join producto p        on p.id_producto = vc.id_producto
                left join venta v           on v.id_venta = vc.id_venta
                left join venta_abono va    on v.id_venta = va.id_venta
            where v.fecha between ? and ?
            /*and va.naturaleza = 'A'*/
            order by v.fecha desc
        ", [$from_date, $till_date]);

        return $output;
    }

}
