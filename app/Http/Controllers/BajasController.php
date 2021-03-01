<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Producto;
use App\ProductoStock;
use App\LogStock;
use DB;
use Auth;

class BajasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }
    
    public function bajas(){
        return view('bajas.bajas');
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
            $output = $found;
    	}else{
    		$output = 'No se encontró existencia de: '.request('cbarra');
    	}

    	return $output;
    }    

/* ====================================================================== *
        BAJA
 * ====================================================================== */    

    public function baja(){
        try{
            DB::beginTransaction();

            /* DISMINUIR EXISTENCIA */

            $msg = '';
            foreach (request('productoStockList') as $row) {
                $found      = ProductoStock::where('cbarra', $row['cbarra'])->with('producto')->first();

                $this->log($found->id_producto, 'Baja Concentrada', request('motivo'), $found->cbarra);

                if($found){
                    $found->delete();
                }else{
                    $msg = 'No se encontró existencia de: '.$row['cbarra'];
                    break;
                }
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
            'id_usuario'        => Auth::id(),
            'transaccion'       => $transaccion,
            'descripcion'       => $descripcion,
            'cbarra'            => $cbarras
        ]);
    }

}
