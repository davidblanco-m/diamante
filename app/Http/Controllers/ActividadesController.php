<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Apartado;
use App\Actividad;
use App\Marca;
use App\Usuario;
use Auth;

class ActividadesController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }

    public function actividades(){
        return view('actividades.actividades');
    }

    public function getInitData(){
        return [
            'currentUsuario'    => Auth::user(),
            'usuarioList'       => Usuario::where('status', 1)->where('role', '<>', 'superr')->orderBy('name')->get()
        ];
    }
    
    public function getData(){
        return [
            'actividadList'  => Actividad::where('fecha', request('fecha'))
                                    ->where('id_usuario', request('id_usuario'))
                                    ->orderBy('id_actividad')
                                    ->get(),
        ];
    }
    
    public function insertActividad(){
        $actividad                          = request('actividad');
        $actividad['id_usuario_creado']     = Auth::id();

        Actividad::create($actividad);
    }

    public function getActividad(){
        return Actividad::find(request('id_actividad'));
    }

    public function updateActividad(){
        return Actividad::where('id_actividad', request('actividad')['id_actividad'])->update(request('actividad'));
    }

    public function deleteActividad(){
        return Actividad::where('id_actividad', request('id_actividad'))->delete();
    }

}
