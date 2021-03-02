<?php

namespace App\Http\Controllers;

use App\Marca;
use App\Producto;
use App\ProductoStock;
use App\LogStock;
use Illuminate\Http\Request;
use File;
use Excel;
use DB;
use Image;
use Auth;
use App\Imports\ProductosImport;

class ProductosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }

    public function productos(){
        return view('productos.productos');
    }

/* ====================================================================== *
        GET DATA
 * ====================================================================== */    
    
    public function getData(){
        $query  = Marca::where('status', true);

        if(Auth::user()->role !== 'admin'){
            //$query->whereNotIn('id_marca', [1, 2, 111, 54, 39, 116, 120, 76, 140, 141, 142, 143, 144]); // Da Accesorios, Lantana, Ambar, Planti, Elle, Lentes de sol, Folen, PD Lantana, PD o'clock, PD Hair&Body, PD Elle, PD Planti
        }

        return [
            'marcaList'         => $query->orderBy('marca', 'DESC')->get(),
        ];
    }

/* ====================================================================== *
        PRODUCTS (LIST, NEW, EDIT, DELETE)
 * ====================================================================== */

    public function getProductoList(){
    	return Producto::
            where('id_marca', request('id_marca'))
            ->where('status', request('status'))
            ->with('producto_stock_list')
            ->orderBy('nombre', 'DESC')
            ->get();
    }

    public function searchProducto(){
        $msg         = '';
        $productoStock  = ProductoStock::where('cbarra', request('cbarra'))
                            ->with('producto.marca')
                            ->first();
        $producto       = Producto::where('cbarra', request('cbarra'))
                            ->with('marca')
                            ->first();

        if($productoStock){ // se encontró el cbarra en stock
            if($productoStock->producto->marca->id_marca."" !== request('id_marca').""){
                $msg        = 'El código de barras '.request('cbarra').' pertence a la marca: '.$productoStock->producto->marca->marca;
            }else{
                $producto   = $productoStock->producto;
                $msg        = 'found_in_stock';
            }
        }else if($producto){ // se encontró el cbarra en el producto (cuando no maneja stock)
            if($producto->marca->id_marca."" !== request('id_marca').""){
                $msg        = 'El código de barras "'.request('cbarra').'" pertence a la marca: '.$producto->marca->marca;
            }else{
                $msg        = 'found_without_stock';
            }
        }else{
            $msg = 'new_producto';
        }       

        return [
            'msg'       => $msg,
            'producto'  => $producto
        ];
    }
    
    public function insertProducto(){

        $new_producto = request('producto');

        if( $new_producto['cbarra'] != '' && $this->check_if_cbarra_exists('', $new_producto['cbarra']) ){
            return 'cbarra_exists';
        }else{
            $producto = Producto::create($new_producto);
            return $producto->id_producto;
        }

    }

    public function getProducto(){
        return Producto::find(request('id_producto'));
    }

    public function updateProducto(){
        $new_producto = request('producto');

        if( $new_producto['cbarra'] != '' && $this->check_if_cbarra_exists($new_producto['id_producto'], $new_producto['cbarra']) ){
            return 'cbarra_exists';
        }else{

            try{
                DB::beginTransaction();

                if(!$new_producto['maneja_stock']){ // Si no tiene stock y tiene registros en la table producto_stock entonces eliminar de ahí
                    ProductoStock::where('id_producto', $new_producto['id_producto'])->delete();
                }

                // Actualizar producto
                $producto = Producto::where('id_producto', $new_producto['id_producto'])->update($new_producto);

                DB::commit();
            }catch(\Exception $e){       
                DB::rollback();
                abort(500, $e->getMessage());
            }
        }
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

    public function check_if_cbarra_exists($id_producto, $cbarra){
        $cbarra_found   = false;
        
        $test = ProductoStock::where('id_producto', '!=', $id_producto)->where('cbarra', $cbarra)->first();
        if($test){ // check if cbarra already exists in another product
            $cbarra_found = true;
        }

        $test = Producto::where('id_producto', '!=', $id_producto)->where('cbarra', $cbarra)->first();
        if($test){ // check if cbarra already exists in another product
            $cbarra_found = true;
        }

        return $cbarra_found;
    }

/* ====================================================================== *
        STOCK OF A PRODUCT
 * ====================================================================== */    

    public function getProductoStockList(){
        return [
            'producto'          => Producto::find(request('id_producto')),
            'productoStockList' => ProductoStock::where('id_producto', request('id_producto'))->get(),
        ];
    }

    public function insertProductoStockList(){
        try{
            DB::beginTransaction();

            $cbarra_found   = false;
            $cbarras        = [];
            foreach (request('productoStockList') as $row) {
                $row['id_producto_stock'] = null;

                if( $this->check_if_cbarra_exists(request('id_producto'), $row['cbarra']) ){ // check if cbarra already exists in another product
                    $cbarra_found = $row['cbarra'];
                    break;
                }

                $cbarras[] = $row['cbarra'];

                ProductoStock::create($row);
            }

            $this->log(request('id_producto'), 'Alta', 'Agregar Existencia', implode(' - ', $cbarras));

            if($cbarra_found){
                DB::rollback();
                return "El código de barra $cbarra_found ya lo tiene otro producto diferente";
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

            $cbarras = [];
            foreach (request('productoStockList') as $row) {
                $productoStock  = ProductoStock::where('id_producto', request('id_producto'))
                                    ->where('id_producto_stock', $row['id_producto_stock'])
                                    ->first();

                $cbarras[]      = $productoStock->cbarra;

                $productoStock->delete();
            }

            $this->log(request('id_producto'), 'Baja', request('motivo'), implode(' - ', $cbarras));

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

            $path = request()->file('excel');
            $data = Excel::toArray(new ProductosImport(), $path)[0]; // [0] -> first sheet
            if(count($data) > 0){
                foreach ($data as $row) {
                    if($row[0] != null && $row[2] != 'precio'){ //que en la tercera columna no diga la palabra "precio", osea que se salte la primera fila
                        $new_producto                   = [];                        
                        $new_producto['id_marca']       = request('id_marca');
                        $new_producto['nombre']         = $row[0];
                        $new_producto['descripcion']    = $row[1];
                        $new_producto['precio']         = $row[2];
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
