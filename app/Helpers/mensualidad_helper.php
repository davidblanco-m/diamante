<?php 

    function mensualidad_hlpr_get_mensualidad($cont, $id_marca, $marca_fecha, $month, $mensualidadList){
        $pagado     = mensualidad_pagada($id_marca, $month, $mensualidadList);
        $status     = '';

        if($pagado){
            $status = 'pagado';
        }else{

            if(mensualidad_hlpr_ya_le_toca_pagar($month, $marca_fecha)){
                $status = 'no_pagado';
            }else{
                $status = 'aun_no_le_toca';
            }

        }

        return [
            'id'            => $cont, 
            'descripcion'   => $month,
            'status'        => $status,
        ];
    }

    function mensualidad_hlpr_get_months(){
        $months = [];
        
        foreach (Carbon\CarbonPeriod::create(Carbon\Carbon::parse('2019-11-01'), '1 month', Carbon\Carbon::today()) as $month) {
            array_unshift($months, $month->format('Y-m-d'));
        }

        return array_slice($months, 0, 5);
    }

    function mensualidad_pagada($id_marca, $fecha, $mensualidadList){
        $found = false;
        foreach ($mensualidadList as $row) {
            if($row->fecha == $fecha && $row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

    function mensualidad_hlpr_ya_le_toca_pagar($month, $fecha_ingreso){
        $output = false;

        if(Carbon\Carbon::parse($month)->format('Y-m') === Carbon\Carbon::today()->format('Y-m')){ // si es el mes actual revisar si ya le toca pagar
        
            //if( (float)Carbon\Carbon::today()->format('d') >= (float)Carbon\Carbon::parse($fecha_ingreso)->format('d') ){
            if( (float)Carbon\Carbon::today()->format('d') >= 8 ){ // si ya es 8 del mes o mas ya tiene que pagar
                $output = true;
            }else{
                $output = false;
            }


        }else{ // si no es el mes actual, entonces definitivamente tiene que pagar
            
            if(Carbon\Carbon::parse($month)->gte(Carbon\Carbon::parse($fecha_ingreso)->firstOfMonth())){ // revisar si el mes es mayor o igual al mes en el que ingresó (luego sale que debe meses en los que aun no entraba a la tienda)
                $output = true;    
            }else{
                $output = false;
            }
            
        }

        return $output;
    }
