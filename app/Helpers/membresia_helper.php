<?php 

    function membresia_hlpr_get_months($start_date){
        $months = [];
        
        foreach (Carbon\CarbonPeriod::create(Carbon\Carbon::parse($start_date), '6 month', Carbon\Carbon::today()) as $month) {
            if($month->gte( new Carbon\Carbon('2020-10-01 00:00:00') )){ // apartir del 01 de octubre 2020 empezamos a cobrar membresia en el sistema
                array_unshift($months, $month->format('Y-m-d'));
            }
        }

        return array_slice($months, 0, 5);
    }

    function membresia_hlpr_get_membresia($cont, $id_marca, $marca_fecha, $month, $membresiaList){
        $pagado     = membresia_pagada($id_marca, $month, $membresiaList);
        $status     = '';

        if($pagado){
            $status = 'pagado';
        }else{
            $status = 'no_pagado';
        }

        return [
            'id'            => $cont, 
            'descripcion'   => $month,
            'status'        => $status,
        ];
    }

    function membresia_pagada($id_marca, $fecha, $membresiaList){
        $found = false;
        foreach ($membresiaList as $row) {
            if($row->fecha == $fecha && $row->id_marca == $id_marca){
                $found = true;
            }
        }

        return $found;
    }

