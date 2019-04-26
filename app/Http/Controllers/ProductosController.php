<?php

namespace App\Http\Controllers;

use App\Marca;
use App\Producto;
use Illuminate\Http\Request;

class ProductosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }

    public function productos(){
        return view('productos.productos');
    }

    public function getMarcaList(){
        return Marca::orderBy('marca', 'DESC')->get();
    }

    public function getProductoList(){
    	return Producto::where('id_marca', request('id_marca'))->orderBy('nombre', 'DESC')->get();
    }
    
    public function insertProducto(){
        Producto::create(request('producto'));
    }

    public function getProducto(){
        return Producto::find(request('id_producto'));
    }

    public function updateProducto(){
        return Producto::where('id_producto', request('producto')['id_producto'])->update(request('producto'));
    }

    public function deleteMarca(){
        return Producto::where('id_producto', request('id_producto'))->delete();
    }

}
