<?php 

	function pagos_hlpr_get_pago($cont, $id_marca, $pago, $pagoMarcaList, $marcas_con_venta){
		$pagado 	= pagos_hlpr_esta_pagado($id_marca, $pago->id_pago, $pagoMarcaList);
    	$status 	= '';

        if($pagado){
            $status = 'pagado';
        }else{

        	if(pagos_hlpr_tiene_venta($id_marca, $marcas_con_venta)){
        		$status = 'no_pagado';
        	}else{
        		$status = 'sin_venta';
        	}

        }

    	return [
            'id'            => $cont,
            'descripcion'   => $pago->descripcion,
            'status'        => $status,
        ];
	}

	function pagos_hlpr_esta_pagado($id_marca, $id_pago, $pagoMarcaList){
        $found = false;
        foreach ($pagoMarcaList as $row) {
            if($row->id_pago == $id_pago && $row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

    function pagos_hlpr_tiene_venta($id_marca, $marcas_con_venta){
    	$found = false;
        foreach ($marcas_con_venta as $row) {
            if($row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

    function pagos_hlpr_get_marcas_con_venta($from, $till){
        $from_date = Carbon\Carbon::parse($from)->startOfDay();
        $till_date = Carbon\Carbon::parse($till)->endOfDay();

        $output = DB::select("
            select 
				p.id_marca
			from 
				venta_cargo vc
				left join producto p        on p.id_producto = vc.id_producto
				left join venta v           on v.id_venta = vc.id_venta
            where v.fecha between ? and ?
			group by p.id_marca
        ", [$from_date, $till_date]);

        return $output;
    }