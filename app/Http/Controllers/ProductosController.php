<?php

namespace App\Http\Controllers;

use App\Marca;
use App\Tipoproducto;
use App\Producto;
use App\ProductoStock;
use Illuminate\Http\Request;
use File;
use Excel;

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
            'marcaList'         => Marca::where('status', true)->orderBy('marca', 'DESC')->get(),
            'tipoproductoList'  => Tipoproducto::where('status', true)->orderBy('nombre')->get()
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

        /* Remove current image of the product */

        $producto   = Producto::find(request('id_producto'));
        $path       = public_path().'/img/productos/';
        if( File::exists($path) ){
            if ($producto->imagen_url!= '' && File::exists($path.$producto->imagen_url)){
                unlink($path.$producto->imagen_url);
            }
        }

        /* Delete product */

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

/* ====================================================================== *
        IMAGE OF A PRODUCT
 * ====================================================================== */        

    public function saveProductoImagen(){
        $path       = public_path().'/img/productos/';
        $imagen     = request('imagen');
        if( File::exists($path) && $imagen!=null && $imagen->isValid() ){

            /* Get producto */

            $producto = Producto::find(request('id_producto'));

            /* Remove current image of the product */

            if ($producto->imagen_url!= '' && File::exists($path.$producto->imagen_url)){
                unlink($path.$producto->imagen_url);
            }

            /* Upload new image to a folder */

            $imagen_url = request('id_producto').'.'.$imagen->extension();
            $imagen->move($path, $imagen_url);

            /* Save new image_url in the DB */

            $producto->imagen_url = $imagen_url;
            $producto->save();
        }
    }

/* ====================================================================== *
        SAVE PRODUCTO LIST FROM EXCEL
 * ====================================================================== */            

    public function saveProductolistFromExcel(){        
        $path = request('excel')->getRealPath();
        $data = Excel::load($path)->get();

         if($data->count()){
            foreach ($data as $row) {
                $new_producto                   = [];
                $new_producto['id_tipoproducto']= $row->id_tipoproducto;
                $new_producto['id_marca']       = request('id_marca');
                $new_producto['nombre']         = $row->nombre;
                $new_producto['descripcion']    = $row->descripcion;
                $new_producto['precio']         = $row->precio;
                $new_producto['status']         = true;

                Producto::create($new_producto);
            }
        }
    }

}
