<?php

namespace App\Http\Controllers;

use App\Marca;
use App\Pago;
use App\PagoMarca;
use App\MarcaDescuento;
use Illuminate\Http\Request;
use DB;

class MarcasController extends Controller{

    public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin');
    }
    
    public function marcas(){
        return view('marcas.marcas');
    }

    public function getMarcaList(){
        return Marca::where('status', request('status'))->orderBy('plan', 'desc')->orderBy('marca')->get();
    }
    
    public function insertMarca(){
        Marca::create(request('marca'));
    }

    public function getMarca(){
        return Marca::find(request('id_marca'));
    }

    public function updateMarca(){
        return Marca::where('id_marca', request('marca')['id_marca'])->update(request('marca'));
    }

    public function deleteMarca(){
        return Marca::where('id_marca', request('id_marca'))->delete();
    }

    public function getMarcaDescuentoList(){
        return MarcaDescuento::where('id_marca', request('id_marca'))->orderBy('id_marca_descuento', 'DESC')->get();
    }

    public function saveMarcaDescuentoList(){
        try{
            DB::beginTransaction();

            MarcaDescuento::where('id_marca', request('id_marca'))->delete();

            foreach (request('marcaDescuentoList') as $row) {
                $row['id_marca_descuento']  = null;
                $row['id_marca']            = request('id_marca');

                MarcaDescuento::create($row);
            }

            DB::commit();
        }catch(\Exception $e){       
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }
}
