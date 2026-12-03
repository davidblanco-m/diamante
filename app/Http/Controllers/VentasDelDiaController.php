<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Venta;
use App\ProductoStock;
use App\Producto;
use App\LogStock;
use App\Corte;
use DB;
use Auth;

class VentasDelDiaController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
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
                vc.cbarra,
                vc.nombre,
                vc.descripcion as cargo_descripcion,
                vc.tipo as cargo_tipo,
                if(vc.naturaleza='C', 1, -1) * (vc.importe-vc.descuento) as importe,
                (select marca from marca where id_marca=p.id_marca) as marca,

                if(va.naturaleza='A', 1, -1) * (va.importe) as abono_importe,
                va.tipo as abono_tipo,
                va.descripcion as abono_descripcion,

                v.fecha as venta_fecha,
                v.id_venta,
                v.devuelta,
                v.id_venta_devuelta,
                v.tipo as venta_tipo,
                v.telefono_cliente,
                (select count(*) from comprobante_envio ce where ce.id_venta = v.id_venta) as comprobantes_enviados,

                ua.name as usuario_atencion
            from 
                venta_cargo vc
                left join producto p        on p.id_producto = vc.id_producto
                left join venta v           on v.id_venta = vc.id_venta
                left join venta_abono va    on v.id_venta = va.id_venta
                left join usuario ua        on ua.id_usuario = v.id_usuario_atencion
            where v.fecha between ? and ?
            /*and va.naturaleza = 'A'*/
            order by v.fecha desc
        ", [$from_date, $till_date]);

        return $output;
    }

    public function devolver(){
        try{
            DB::beginTransaction();

            /* GET VENTA */

            $venta              = Venta::find(request('id_venta'));
            $venta->devuelta    = true;
            $venta->save();

            /* GET CORTE */

            $corte              = Corte::whereNull('fecha_cerrar')->first();

            /* NEW CARGOS */

            $new_cargos = [];
            foreach ($venta->venta_cargo_list->toArray() as $row) {
                $row['naturaleza']  = 'A';
                $new_cargos[]       = $row; 
            }

            /* NEW ABONOS */

            $new_abonos = [];
            foreach ($venta->venta_abono_list->toArray() as $row) {
                $row['naturaleza']  = 'C';
                //$row['tipo']        = 'efectivo'; // se debe regresar de la misma manera en la que se cobró
                $row['descripcion'] = request('motivo');
                $new_abonos[]       = $row; 
            }

            $output = $new_abonos;

            /* NEW VENTA */

            $new_venta          = Venta::create([
                                    'id_usuario'        => Auth::id(),
                                    'id_corte'          => $corte->id_corte,
                                    'fecha'             => Carbon::now(),
                                    'id_venta_devuelta' => $venta->id_venta,
                                    'tipo'              => 'venta'
                                ]);

            $new_venta->venta_cargo_list()->createMany($new_cargos);
            $new_venta->venta_abono_list()->createMany($new_abonos);

            /* REGRESAR EXISTENCIA */

            $msg = '';
            foreach ($venta->venta_cargo_list->toArray() as $row) {
                $producto = Producto::where('id_producto', $row['id_producto'])->first();

                if($producto && $producto->maneja_stock){ // regresar existencia solo si el producto tiene stock, si no, pues no se hace nada

                    // check if cbarra already exists in another product

                    $test       = ProductoStock::where('id_producto', '!=', $row['id_producto'])->where('cbarra', $row['cbarra'])->first();
                    if($test){
                        $msg    = "No se puede regresar  porque el codigo de barra ".$row['cbarra']." ya lo tiene otro producto diferente";
                        break;
                    }

                    // save producto stock

                    ProductoStock::create([
                        'id_producto_stock'     => null,
                        'id_producto'           => $row['id_producto'],
                        'cbarra'                => $row['cbarra'],
                    ]);

                    // save log

                    $this->log($row['id_producto'], 'Alta', 'Regresar Existencia Por Devolución', $row['cbarra']);

                }
            }

            /* COMMIT OR ROLLBACK */

            if($msg != ''){
                DB::rollback();
                return $msg;
            }

            DB::commit();
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

    private function log($id_producto, $transaccion, $descripcion, $cbarras){
        LogStock::create([
            'id_producto'       => $id_producto,
            'id_usuario'        => Auth::id(),
            'transaccion'       => $transaccion,
            'descripcion'       => $descripcion,
            'cbarra'            => $cbarras
        ]);
    }

}
