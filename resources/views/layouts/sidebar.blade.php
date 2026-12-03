<v-navigation-drawer
        temporary
        clipped
        fixed
        v-model="showSidebar"
        app
        dark
    >

    <v-list dense>

        <!--
        <v-list-group no-action color="">
            <template v-slot:activator>
                <v-list-item-action><v-icon>person</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Titulo</v-list-item-title>
                </v-list-item-content>
            </template>

            <v-list-item>
                <v-list-item-content>
                    <v-list-item-title>Prueba</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        </v-list-group>
        -->
        
        @if (Auth::user()->role == 'super')
            <v-list-item onclick="window.location.href = 'usuarios';" @click="">
                <v-list-item-action><v-icon>person</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Usuarios</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

<!--
    /* ====================================================================== *
          MARCAS Y PRODUCTOS
     * ====================================================================== */    
 -->        

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-subheader class="grey--text text--darken-1">MARCAS Y PRODUCTOS</v-subheader>
        @endif
        
        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin')
            <v-list-item onclick="window.location.href = 'marcas';" @click="">
                <v-list-item-action><v-icon>loyalty</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Marcas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif
        
        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'productos';" @click="">
                <v-list-item-action><v-icon>storage</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Productos</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'bajas';" @click="">
                <v-list-item-action><v-icon>arrow_downward</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Bajas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'log_productos';" @click="">
                <v-list-item-action><v-icon>history</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Log de Productos</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

<!--
    /* ====================================================================== *
          VENTAS
     * ====================================================================== */    
 -->        

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-subheader class="grey--text text--darken-1">VENTAS</v-subheader>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas') 
            <v-list-item onclick="window.location.href = 'apartados';" @click="">
                <v-list-item-action><v-icon>assignment_turned_in</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Apartados</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'corte';" @click="">
                <v-list-item-action><v-icon>attach_money</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Corte</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif
        
        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'ventas';" @click="">
                <v-list-item-action><v-icon>shopping_cart</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Ventas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'ventas_del_dia';" @click="">
                <v-list-item-action><v-icon>today</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Ventas del Día</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'comprobantes';" @click="">
                <v-list-item-action><v-icon>send</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Comprobantes Enviados</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

<!--
    /* ====================================================================== *
          PERSONAL
     * ====================================================================== */    
 -->
<!--
        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-subheader class="grey--text text--darken-1">PERSONAL</v-subheader>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-list-item onclick="window.location.href = 'actividades';" @click="">
                <v-list-item-action><v-icon>fact_check</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Actividades</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif
-->
<!--
    /* ====================================================================== *
          REPORTES
     * ====================================================================== */    
 -->

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin' || Auth::user()->role == 'ventas')
            <v-subheader class="grey--text text--darken-1">REPORTES</v-subheader>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin')
            <v-list-item onclick="window.location.href = 'pagos_y_mensualidad';" @click="">
                <v-list-item-action><v-icon>money</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Pagos y Mensualidad</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'reporte_ventas';" @click="">
                <v-list-item-action><v-icon>show_chart</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Reporte de Ventas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'super' || Auth::user()->role == 'admin' || Auth::user()->role == 'ventas-admin')
            <v-list-item onclick="window.location.href = 'reporte_marcas';" @click="">
                <v-list-item-action><v-icon>bar_chart</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Reporte de Marcas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        <br><br><br><br>

    </v-list>
</v-navigation-drawer>