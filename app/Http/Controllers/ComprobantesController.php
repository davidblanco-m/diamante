<?php

namespace App\Http\Controllers;

use App\ComprobanteEnvio;
use App\Venta;
use Auth;
use Carbon\Carbon;
use DB;

class ComprobantesController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
        $this->middleware('role:super,admin,ventas-admin,ventas');
    }

    public function comprobantes()
    {
        return view('comprobantes.comprobantes');
    }

    /* ====================================================================== *
            COMPROBANTE (texto que se manda por whatsapp)
     * ====================================================================== */

    public function getComprobante()
    {
        $venta = Venta::find(request('id_venta'));

        if (!$venta) {
            return 'No se encontró la venta';
        }

        return [
            'id_venta'  => $venta->id_venta,
            'telefono'  => $venta->telefono_cliente,
            'mensaje'   => $this->mensaje($venta),
        ];
    }

    public function registrarEnvio()
    {
        $venta      = Venta::find(request('id_venta'));
        $telefono   = $this->normalizarTelefono(request('telefono'));

        if (!$venta) {
            return 'No se encontró la venta';
        }

        if (!$telefono) {
            return 'El número de WhatsApp debe tener 10 dígitos';
        }

        try {
            DB::beginTransaction();

            $venta->telefono_cliente = $telefono;
            $venta->save();

            ComprobanteEnvio::create([
                'id_venta'      => $venta->id_venta,
                'id_usuario'    => Auth::id(),
                'telefono'      => $telefono,
                'mensaje'       => $this->mensaje($venta),
            ]);

            DB::commit();
        } catch (\Exception $e) {
            DB::rollback();
            abort(500, $e->getMessage());
        }
    }

    /* ====================================================================== *
            LISTADO DE ENVIOS
     * ====================================================================== */

    public function getEnvioList()
    {
        $from_date = Carbon::parse(request('from_date'))->startOfDay();
        $till_date = Carbon::parse(request('till_date'))->endOfDay();

        return DB::select("
            select
                ce.id_comprobante_envio,
                ce.id_venta,
                ce.telefono,
                ce.created_at as fecha_envio,
                v.fecha as venta_fecha,
                v.devuelta,
                u.name as usuario,
                (
                    select sum(if(vc.naturaleza='C', 1, -1) * (vc.importe - vc.descuento))
                    from venta_cargo vc
                    where vc.id_venta = ce.id_venta
                ) as total
            from
                comprobante_envio ce
                left join venta v   on v.id_venta = ce.id_venta
                left join usuario u on u.id_usuario = ce.id_usuario
            where ce.created_at between ? and ?
            order by ce.created_at desc
        ", [$from_date, $till_date]);
    }

    /* ====================================================================== *
            HELPERS
     * ====================================================================== */

    /**
     * Deja el telefono en 10 digitos (formato Mexico). Acepta +52, 52 y 521 al inicio.
     */
    private function normalizarTelefono($telefono)
    {
        $digitos = preg_replace('/\D/', '', (string) $telefono);

        if (strlen($digitos) == 13 && substr($digitos, 0, 3) == '521') {
            $digitos = substr($digitos, 3);
        } elseif (strlen($digitos) == 12 && substr($digitos, 0, 2) == '52') {
            $digitos = substr($digitos, 2);
        }

        return strlen($digitos) == 10 ? $digitos : null;
    }

    private function mensaje(Venta $venta)
    {
        $venta->load(['venta_cargo_list', 'venta_abono_list', 'usuario', 'usuario_atencion']);

        $lineas     = [];
        $lineas[]   = '*'.env('STORE_NAME', 'Comprobante de compra').'*';
        $lineas[]   = 'Comprobante de compra';
        $lineas[]   = 'Folio: '.$venta->id_venta.' · '.Carbon::parse($venta->fecha)->format('d/m/Y H:i');

        $atendio = $venta->usuario_atencion ?: $venta->usuario;
        if ($atendio) {
            $lineas[] = 'Atendió: '.$atendio->name;
        }

        if ($venta->id_venta_devuelta) {
            $lineas[] = 'Devolución de la venta folio '.$venta->id_venta_devuelta;
        }

        $lineas[] = '';

        $total = 0;
        foreach ($venta->venta_cargo_list as $cargo) {
            $signo  = $cargo->naturaleza == 'C' ? 1 : -1;
            $nombre = $cargo->nombre;

            if (in_array($cargo->tipo, ['mensualidad', 'membresia']) && $cargo->descripcion) {
                $nombre .= ' ('.$cargo->descripcion.')';
            } elseif ($cargo->tipo == 'otras ventas' && $cargo->descripcion) {
                $nombre .= ' - '.$cargo->descripcion;
            }

            $cantidad   = $cargo->cantidad > 1 ? $cargo->cantidad.' x ' : '';
            $lineas[]   = $cantidad.$nombre.': '.$this->dinero($signo * $cargo->importe);

            if ($cargo->descuento > 0) {
                $desc       = $cargo->descripcion_descuento ? ' ('.$cargo->descripcion_descuento.')' : '';
                $lineas[]   = '   Descuento'.$desc.': -'.$this->dinero($cargo->descuento);
            }

            $total += $signo * ($cargo->importe - $cargo->descuento);
        }

        $lineas[] = '';
        $lineas[] = '*Total: '.$this->dinero($total).'*';

        foreach ($venta->venta_abono_list as $abono) {
            $signo  = $abono->naturaleza == 'A' ? 1 : -1;

            // en efectivo se guarda el importe aplicado y el cambio en la descripcion ("Cambio: $86")
            $cambio = 0;
            if ($abono->tipo == 'efectivo' && preg_match('/^Cambio:\s*\$?\s*([\d.,]+)/', (string) $abono->descripcion, $m)) {
                $cambio = (float) str_replace(',', '', $m[1]);
            }

            $lineas[] = ucfirst($abono->tipo).': '.$this->dinero($signo * ($abono->importe + $cambio));

            if ($cambio > 0) {
                $lineas[] = 'Cambio: '.$this->dinero($cambio);
            }
        }

        if ($venta->devuelta) {
            $lineas[] = '';
            $lineas[] = '_Esta venta fue devuelta._';
        }

        $lineas[] = '';
        $lineas[] = '¡Gracias por su compra!';

        return implode("\n", $lineas);
    }

    private function dinero($importe)
    {
        return ($importe < 0 ? '-' : '').'$'.number_format(abs($importe), 2);
    }
}
