<?php

namespace App\Http\Controllers;

use App\Marca;
use Illuminate\Http\Request;

class MarcasController extends Controller{

    public function __construct(){
        $this->middleware('auth');
    }
    
    public function marcas(){
        return view('marcas.marcas');
    }

    public function getMarcaList(){
        return Marca::where('status', request('status'))->orderBy('marca', 'DESC')->get();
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
}
