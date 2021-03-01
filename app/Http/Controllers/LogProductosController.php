<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\LogStock;
use App\Marca;
use Auth;
use Carbon\Carbon;

class LogProductosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super,admin');
    }
    
    public function log_productos(){
        return view('log_productos.log_productos');
    }

    public function getMarcaList(){
        return Marca::where('status', true)->orderBy('marca', 'DESC')->get();
    }

    public function getLogStockList(){
    	$from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        $output     = LogStock::whereBetween('created_at', [$from_date, $till_date]);

        if(request('id_marca') != '*'){
            $output
                ->whereHas('producto', function($q) { 
                    $q->where('id_marca', '=', request('id_marca')); 
                });
        }

        return $output
                    ->with('producto.marca')
                    ->orderBy('created_at', 'DESC')
                    ->get();
    }

}
