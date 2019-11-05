<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Marca;
use App\Mensualidad;
use DB;
use Carbon\Carbon;
use Carbon\CarbonPeriod;

class MensualidadController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:admin');
    }
    
    public function mensualidad(){
        return view('mensualidad.mensualidad');
    }

    public function getData(){
        $months = [];
        foreach (CarbonPeriod::create(Carbon::parse('2019-10-01'), '1 month', Carbon::today()) as $month) {
            array_unshift($months, $month->format('Y-m-d'));
        }

        return [
            'marcaList'         => Marca::where('status', true)->orderBy('marca', 'ASC')->get(),
            'monthList'         => $months,
        ];
    }

    public function getMensualidad(){
        $test = Mensualidad::where('fecha', request('fecha'))->where('id_marca', request('id_marca'))->with('marca')->first();

        if($test){ // revisar si el pago ya existe
            return $test;
        }else{
            return '';
        }
    }

    public function pagar(){
        $mensualidad = request('mensualidad');

        $test = Mensualidad::where('fecha', request('fecha'))->where('id_marca', request('id_marca'))->first();
        if($test){ // revisar si el pago ya existe
            return "Este pagó ya fue realizado anteriormente";
        }else{
            Mensualidad::create($mensualidad);
        }
    }

}
