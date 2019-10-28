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
        $this->middleware('role:admin');
    }
    
    public function marcas(){
        return view('marcas.marcas');
    }

    public function getMarcaList(){
        $marcaList      = Marca::where('status', request('status'))->orderBy('marca')->get();

    /* AGREGAR PAGOS A LA LISTA DE MARCAS */

        $pagoList       = Pago::orderBy('fecha_inicial', 'DESC')->take(5)->get();
        $pagoMarcaList  = PagoMarca::whereIn('id_pago', $pagoList->pluck('id_pago'))->with('pago')->get();

        foreach ($marcaList as $row_marca) {
            $pagos = [];

            foreach ($pagoList as $row_pago) {
                $pagado = $this->esta_pagado($row_marca->id_marca, $row_pago->id_pago, $pagoMarcaList);

                if(!pagado){
                    // revisar si realmente se le debe pagar algo
                }

                $pagos[] = [
                    'id_pago'       => $row_pago->id_pago,
                    'descripcion'   => $row_pago->descripcion,
                    'pagado'        => $pagado,
                ];
            }

            $row_marca->pagos = $pagos;
        }

    /* RETURN */

        return $marcaList;
    }

    public function esta_pagado($id_marca, $id_pago, $pagoMarcaList){
        $found = false;
        foreach ($pagoMarcaList as $row) {
            if($row->id_pago == $id_pago && $row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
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
