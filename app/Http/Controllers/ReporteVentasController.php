<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\VentaCargo;
use DB;
use Carbon\Carbon;

class ReporteVentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin');
    }

    public function reporte_ventas(){
        return view('reporte_ventas.reporte_ventas');
    }

    public function getVenta(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        $output = DB::select("
            select 
                m.id_marca,
                m.marca,
                m.puntodiamante,
                m.plan,
                m.mensualidad,
                m.comision_efectivo,
                u.name as usuario_atencion,
                v.id_usuario_atencion,
                exists(select tipo from venta_abono where id_venta = vc.id_venta and tipo = 'tarjeta' limit 1) as tarjeta,
                /*count(*) as cantidad,*/
                sum( if(vc.naturaleza='C', 1, -1) * (cantidad) ) as cantidad,
                sum( if(vc.naturaleza='C', 1, -1) * (importe-descuento) ) as importe
            from 
                venta_cargo vc
                left join producto p        on p.id_producto = vc.id_producto
                left join marca m           on m.id_marca = p.id_marca
                left join venta v           on v.id_venta = vc.id_venta
                left join usuario u         on u.id_usuario = v.id_usuario_atencion
            where v.fecha between ? and ?
            and v.tipo = 'venta'
            group by id_marca, tarjeta, v.id_usuario_atencion
        ", [$from_date, $till_date]);

        return $output;
    }

    public function getVentaMarca(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        if(request('id_marca') == null){ // Otras ventas (sin marca)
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
                and v.tipo = 'venta'
                and p.id_marca is null
                group by tarjeta
            ", [$from_date, $till_date]);
        }else{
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
                and v.tipo = 'venta'
                and p.id_marca = ?
                group by id_producto, tarjeta
            ", [$from_date, $till_date, request('id_marca')]);
        }

        return $output;
    }

    public function getVentaMarcaDetalle(){
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        if(request('id_producto') == null){ // Otras Ventas (sin marca)
            $output = DB::select("
                select 
                    p.id_producto,
                    vc.nombre,
                    vc.descripcion,
                    exists(select tipo from venta_abono where id_venta = vc.id_venta and tipo = 'tarjeta' limit 1) as tarjeta,
                    vc.cantidad,
                    vc.naturaleza,
                    vc.importe,
                    vc.descuento,
                    vc.cbarra,
                    v.fecha
                from 
                    venta_cargo vc
                    left join producto p        on p.id_producto = vc.id_producto
                    left join venta v           on v.id_venta = vc.id_venta
                where v.fecha between ? and ?
                and v.tipo = 'venta'
                and p.id_producto is null
            ", [$from_date, $till_date]);
        }else{
            $output = DB::select("
                select 
                    p.id_producto,
                    vc.nombre,
                    vc.descripcion,
                    exists(select tipo from venta_abono where id_venta = vc.id_venta and tipo = 'tarjeta' limit 1) as tarjeta,
                    vc.cantidad,
                    vc.naturaleza,
                    vc.importe,
                    vc.descuento,
                    vc.cbarra,
                    v.fecha
                from 
                    venta_cargo vc
                    left join producto p        on p.id_producto = vc.id_producto
                    left join venta v           on v.id_venta = vc.id_venta
                where v.fecha between ? and ?
                and v.tipo = 'venta'
                and p.id_producto = ?
            ", [$from_date, $till_date, request('id_producto')]);
        }

        return $output;
    }

}
