<?php

namespace App\Http\Controllers;

use App\Producto;
use App\ProductoStock;
use App\Corte;
use App\Venta;
use App\VentaCargo;
use App\VentaAbono;
use App\LogStock;
use App\LogCargo;
use App\MarcaDescuento;
use Illuminate\Http\Request;
use Auth;
use DB;
use Carbon\Carbon;

class VentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin,cajero');
    }
    
    public function ventas(){
        return view('ventas.ventas');
    }

    public function getCorte(){
        return Corte::whereNull('fecha_cerrar')->first();
    }

/* ====================================================================== *
        GET PRODUCTO STOCK
 * ====================================================================== */    

    public function getProductoStock(){
    	$output 	= '';
    	$found 		= ProductoStock::
                        where('cbarra', request('cbarra'))
                        ->whereNotIn('id_producto_stock', request('currentProductoStockList'))
                        ->with('producto.marca')
                        ->first();

    	if($found){

            // Descuentos de la marca
            $marcaDescuentoList = MarcaDescuento::where('id_marca', $found->producto->id_marca)->get();

            // Guardar busqueda
            $corte      =  Corte::whereNull('fecha_cerrar')->first();
            $logCargo   = LogCargo::create([
                'id_corte'          => $corte->id_corte,
                'id_producto_stock' => $found->id_producto_stock,
                'id_producto'       => $found->id_producto,
                'cbarra'            => $found->cbarra,
                'nombre'            => $found->producto->nombre,
                'descripcion'       => $found->producto->descripcion,
                'precio'            => $found->producto->precio,
                'id_user'           => Auth::id(),
            ]);

            // Output
            $output = [
                'productoStock'         => $found,
                'id_log_cargo'          => $logCargo->id_log_cargo,
                'marcaDescuentoList'    => $marcaDescuentoList
            ];
    	}else{
    		$output = 'No se encontró existencia de: '.request('cbarra');
    	}

    	return $output;
    }

/* ====================================================================== *
        VENTA
 * ====================================================================== */    

    public function saveVenta(){
        try{
            DB::beginTransaction();

            /* GET CORTE */

            $corte = Corte::whereNull('fecha_cerrar')->first();

            /* VENTA */

            $venta = Venta::create([
                'id_user'   => Auth::id(),
                'id_corte'  => $corte->id_corte,
                'fecha'     => Carbon::now()
            ]);

            $venta->venta_cargo_list()->createMany(request('ventaCargoList'));
            $venta->venta_abono_list()->createMany(request('ventaAbonoList'));

            /* DISMINUIR EXISTENCIA */

            $msg = '';
            foreach (request('ventaCargoList') as $row) {
                $found      = ProductoStock::where('cbarra', $row['cbarra'])->with('producto')->first();

                $this->log($found->id_producto, 'Venta', 'Se vendió en el corte '.$corte->id_corte, $found->cbarra);

                if($found){
                    $found->delete();
                }else{
                    $msg = 'No se encontró existencia de: '.$row['cbarra'];
                    break;
                }
            }

            /* BORRAR DE LOG_CARGO */

            foreach (request('ventaCargoList') as $row) {
                LogCargo::where('id_log_cargo', $row['id_log_cargo'])->first()->delete();
            }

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
            'id_user'           => Auth::id(),
            'transaccion'       => $transaccion,
            'descripcion'       => $descripcion,
            'cbarra'            => $cbarras
        ]);
    }

/* ====================================================================== *
        GET LOG CARGO
 * ====================================================================== */    

    public function getLogCargoList(){

        $corte = Corte::whereNull('fecha_cerrar')->first();

        return LogCargo::
            where('id_corte', $corte->id_corte)
            ->orderBy('created_at', 'DESC')
            ->get();
    }

}
