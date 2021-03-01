<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Apartado;
use App\Marca;
use Auth;

class ApartadosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }

    public function apartados(){
        return view('apartados.apartados');
    }

    public function getData(){
        return [
        	'apartadoList' 	=> Apartado::where('status', request('status'))->orderBy('id_apartado')->with('marca')->with('usuario')->get(),
        	'marcaList' 	=> Marca::where('status', true)->orderBy('marca')->get()
        ];
    }
    
    public function insertApartado(){
        $apartado                   = request('apartado');
        $apartado['id_usuario']     = Auth::id();

        Apartado::create($apartado);
    }

    public function getApartado(){
        return Apartado::find(request('id_apartado'));
    }

    public function updateApartado(){
        return Apartado::where('id_apartado', request('apartado')['id_apartado'])->update(request('apartado'));
    }

    public function deleteApartado(){
        return Apartado::where('id_apartado', request('id_apartado'))->delete();
    }

}
