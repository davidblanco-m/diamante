<?php

namespace App\Http\Controllers;

use App\Marca;
use App\Tipoproducto;
use App\Producto;
use App\ProductoStock;
use Illuminate\Http\Request;

class ProductosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }

    public function productos(){
        return view('productos.productos');
    }

/* ====================================================================== *
        GET DATA
 * ====================================================================== */    
    
    public function getData(){
        return [
            'marcaList'         => Marca::orderBy('marca', 'DESC')->get(),
            'tipoproductoList'  => Tipoproducto::orderBy('nombre')->get()
        ];
    }

/* ====================================================================== *
        PRODUCTS (LIST, NEW, EDIT, DELETE)
 * ====================================================================== */

    public function getProductoList(){
    	return Producto::
            where('id_marca', request('id_marca'))
            ->where('status', request('status'))
            ->with('tipoproducto')
            ->with('producto_stock_list')
            ->orderBy('nombre', 'DESC')
            ->get();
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

    public function deleteProducto(){
        return Producto::where('id_producto', request('id_producto'))->delete();
    }

/* ====================================================================== *
        STOCK OF A PRODUCT
 * ====================================================================== */    

    public function getProductoStockList(){
        return ProductoStock::
            where('id_producto', request('id_producto'))
            ->get();
    }

    public function saveProductoStockList(){
        ProductoStock::where('id_producto', request('id_producto'))->delete();

        foreach (request('productoStockList') as $row) {
            $row['id_producto_stock'] = null;

            ProductoStock::create($row);
        }
    }

}
