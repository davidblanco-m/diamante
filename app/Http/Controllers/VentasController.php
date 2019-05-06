<?php

namespace App\Http\Controllers;

use App\Producto;
use Illuminate\Http\Request;

class VentasController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
    }
    
    public function ventas(){
        return view('ventas.ventas');
    }

}
