<?php

namespace App\Http\Controllers;

use App\Corte;
use App\LogCargo;
use App\LogStock;
use App\MarcaDescuento;
use App\Producto;
use App\ProductoStock;
use App\Usuario;
use App\Venta;
use App\VentaAbono;
use App\VentaCargo;
use Auth;
use Carbon\Carbon;
use DB;
use Illuminate\Http\Request;

class VentasController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }

    public function ventas()
    {
        return view('ventas.ventas');
    }

    public function getData()
    {
        return [
            'corte' => Corte::whereNull('fecha_cerrar')->first(),
            'usuarioList' => Usuario::whereNotIn('role', ['super'])->where('status', 1)->orderBy('name')->get()
        ];
    }

    /* ====================================================================== *
            GET CARGO
     * ====================================================================== */

    public function getCargo()
    {
        $output             = '';
        $found              = false;
        $id_producto_stock  = null;
        $cbarra             = '';

        $productoStock  = ProductoStock::where('cbarra', request('cbarra'))
                            ->whereNotIn('id_producto_stock', request('currentProductoStockList'))
                            ->with('producto.marca')
                            ->first();

        $producto       = Producto::where('cbarra', request('cbarra'))
                            ->with('marca')
                            ->first();

        if ($productoStock) { // se encontró el cbarra en stock
            $found              = true;
            $producto           = $productoStock->producto;
            $id_producto_stock  = $productoStock->id_producto_stock;
            $cbarra             = $productoStock->cbarra;
        } elseif ($producto) { // se encontró el cbarra en el producto (cuando no maneja stock)
            $found              = true;
            $id_producto_stock  = 0;
            $cbarra             = $producto->cbarra;
        }

        if ($found) {

            // Descuentos de la marca
            $marcaDescuentoList = MarcaDescuento::where('id_marca', $producto->id_marca)->get();

            // Guardar busqueda
            $corte      = Corte::whereNull('fecha_cerrar')->first();
            $logCargo   = LogCargo::create([
                'id_corte'          => $corte->id_corte,
                'id_producto_stock' => $id_producto_stock,
                'id_producto'       => $producto->id_producto,
                'cbarra'            => $cbarra,
                'nombre'            => $producto->nombre,
                'descripcion'       => $producto->descripcion,
                'precio'            => $producto->precio,
                'id_usuario'        => Auth::id(),
            ]);

            $output = [
                'id_producto_stock'     => $id_producto_stock,
                'id_log_cargo'          => $logCargo->id_log_cargo,
                'id_producto'           => $producto->id_producto,
                'cbarra'                => $cbarra,
                'nombre'                => $producto->nombre,
                'tipo'                  => 'producto',
                'descripcion'           => $producto->descripcion,
                'marca'                 => $producto->marca->marca,
                'cantidad'              => 1,
                'importe'               => $producto->precio,
                'descuento'             => 0,
                'naturaleza'            => 'C',
                'marcaDescuentoList'    => $marcaDescuentoList,
            ];
        } else {
            $output = 'No se encontró existencia de: '.request('cbarra');
        }

        return $output;
    }

    /* ====================================================================== *
            VENTA
     * ====================================================================== */

    public function saveVenta()
    {
        try {
            DB::beginTransaction();

            /* GET CORTE */

            $corte = Corte::whereNull('fecha_cerrar')->first();

            /* VENTA */

            $venta = Venta::create([
                'id_usuario'    => Auth::id(),
                'id_corte'      => $corte->id_corte,
                'fecha'         => Carbon::now(),
                'tipo'          => 'venta',
                'id_usuario_atencion' => request('id_usuario_atencion'),
            ]);

            $venta->venta_cargo_list()->createMany(request('ventaCargoList'));
            $venta->venta_abono_list()->createMany(request('ventaAbonoList'));

            /* DISMINUIR EXISTENCIA */

            $msg = '';
            foreach (request('ventaCargoList') as $row) {
                $productoStock      = ProductoStock::where('cbarra', $row['cbarra'])->with('producto')->first();
                $producto           = Producto::where('cbarra', $row['cbarra'])->first();

                if ($row['tipo'] != 'producto') {
                    // do nothing, no es una venta de algun producto (puede ser otras ventas)
                } elseif ($productoStock) { // tiene stock
                    $this->log($productoStock->id_producto, 'Venta', 'Se vendió en el corte '.$corte->id_corte, $productoStock->cbarra);

                    $productoStock->delete();
                } elseif ($producto) { // no tiene stock, asi que no se disminuye la existencia
                    $this->log($producto->id_producto, 'Venta', 'Se vendió en el corte '.$corte->id_corte, $producto->cbarra);
                } else {
                    $msg = 'No se encontró existencia de: '.$row['cbarra'];
                    break;
                }
            }

            /* BORRAR DE LOG_CARGO */

            foreach (request('ventaCargoList') as $row) {
                if ($row['id_log_cargo'] != null) { // no aplica para otras ventas (no se registra un log de eso)
                    LogCargo::where('id_log_cargo', $row['id_log_cargo'])->first()->delete();
                }
            }

            if ($msg != '') {
                DB::rollback();
                return $msg;
            }

            DB::commit();

            return ['id_venta' => $venta->id_venta];
        } catch (\Exception $e) {
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

    private function log($id_producto, $transaccion, $descripcion, $cbarras)
    {
        LogStock::create([
            'id_producto'       => $id_producto,
            'id_usuario'        => Auth::id(),
            'transaccion'       => $transaccion,
            'descripcion'       => $descripcion,
            'cbarra'            => $cbarras
        ]);
    }

    /* ====================================================================== *
            GET LOG CARGO
     * ====================================================================== */

    public function getLogCargoList()
    {
        $corte = Corte::whereNull('fecha_cerrar')->first();

        return LogCargo::where('id_corte', $corte->id_corte)
            ->orderBy('created_at', 'DESC')
            ->get();
    }
}
