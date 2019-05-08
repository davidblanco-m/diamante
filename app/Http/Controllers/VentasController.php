<?php

namespace App\Http\Controllers;

use App\Producto;
use App\ProductoStock;
use App\Corte;
use App\Venta;
use App\VentaCargo;
use App\VentaAbono;
use Illuminate\Http\Request;
use Auth;

class VentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }
    
    public function ventas(){
        return view('ventas.ventas');
    }

    public function getProductoStock(){
    	$output 	= '';
    	$found 		= ProductoStock::
                        where('cbarra', request('cbarra'))
                        ->whereNotIn('id_producto_stock', request('currentProductoStockList'))
                        ->with('producto')
                        ->first();

    	if($found){
    		$output = $found;
    	}else{
    		$output = 'No se encontró existencia de: '.request('cbarra');
    	}

    	return $output;
    }

    public function saveVenta(){
        $corte = Corte::where('id_user', Auth::id())->whereNull('fecha_cerrar')->first();

        $venta = Venta::create([
            'id_user'   => Auth::id(),
            'id_corte'  => $corte->id_corte,
        ]);

        $venta->venta_cargo_list()->createMany(request('ventaCargoList'));
    }

}
