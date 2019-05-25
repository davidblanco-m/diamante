<?php

namespace App\Http\Controllers;

use App\Marca;
use App\Tipoproducto;
use App\Producto;
use App\ProductoStock;
use Illuminate\Http\Request;
use File;
use Excel;
use DB;
use Image;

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
        try{
            DB::beginTransaction();

            /* Remove current image of the product */

            $producto   = Producto::find(request('id_producto'));
            $path       = public_path().'/img/productos/';
            if( File::exists($path) ){
                if ($producto->imagen_url!= '' && File::exists($path.$producto->imagen_url)){
                    unlink($path.$producto->imagen_url);
                }
            }

            /* Delete product */

            Producto::where('id_producto', request('id_producto'))->delete();

            DB::commit();
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

/* ====================================================================== *
        STOCK OF A PRODUCT
 * ====================================================================== */    

    public function getProductoStockList(){
        return ProductoStock::
            where('id_producto', request('id_producto'))
            ->get();
    }

    public function newProductoStockList(){
        try{
            DB::beginTransaction();

            $cbarra_found = false;
            foreach (request('productoStockList') as $row) {
                $row['id_producto_stock'] = null;

                $test = ProductoStock::where('id_producto', '!=', request('id_producto'))->where('cbarra', $row['cbarra'])->first();
                if($test){ // check if cbarra already exists in another product
                    $cbarra_found = $row['cbarra'];
                    break;
                }

                ProductoStock::create($row);
            }

            if($cbarra_found){
                DB::rollback();
                return "El codigo de barra $cbarra_found ya lo tiene otro producto diferente";
            }else{
                DB::commit();
            }
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

    public function deleteProductoStockList(){
        try{
            DB::beginTransaction();

            foreach (request('productoStockList') as $row) {

                ProductoStock::
                    where('id_producto', request('id_producto'))
                    ->where('id_producto_stock', $row['id_producto_stock'])
                    ->delete();

            }

            DB::commit();
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

    /*
    public function saveProductoStockList(){
        try{
            DB::beginTransaction();

            ProductoStock::where('id_producto', request('id_producto'))->delete();

            $cbarra_found = false;
            foreach (request('productoStockList') as $row) {
                $row['id_producto_stock'] = null;

                $test = ProductoStock::where('id_producto', '!=', request('id_producto'))->where('cbarra', $row['cbarra'])->first();
                if($test){ // check if cbarra already exists in another product
                    $cbarra_found = $row['cbarra'];
                    break;
                }

                ProductoStock::create($row);
            }

            if($cbarra_found){
                DB::rollback();
                return "El codigo de barra $cbarra_found ya lo tiene otro producto diferente";
            }else{
                DB::commit();
            }
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }
    */

/* ====================================================================== *
        IMAGE OF A PRODUCT
 * ====================================================================== */        

    public function saveProductoImagen(){
        try{
            DB::beginTransaction();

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
                Image::make($imagen)->save($path.$imagen_url);

                /* Save new image_url in the DB */

                $producto->imagen_url = $imagen_url;
                $producto->save();
            }

            DB::commit();
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

/* ====================================================================== *
        SAVE PRODUCTO LIST FROM EXCEL
 * ====================================================================== */            

    public function saveProductolistFromExcel(){      
        try{
            DB::beginTransaction();

            $path = request('excel')->getRealPath();
            $data = Excel::load($path)->get();

            if($data->count()){
                foreach ($data as $row) {
                    if($row->nombre != null){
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

            DB::commit();
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

}
