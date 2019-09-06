<v-navigation-drawer
      clipped
      fixed
      v-model="showSidebar"
      app
      dark
    >
    <v-list dense>
        
        @if (Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'marcas';" @click="">
                <v-list-item-action><v-icon>loyalty</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Marcas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif
        
        @if (Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'productos';" @click="">
                <v-list-item-action><v-icon>storage</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Productos</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'log_productos';" @click="">
                <v-list-item-action><v-icon>history</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Log de Productos</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'bajas';" @click="">
                <v-list-item-action><v-icon>arrow_downward</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Bajas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'admin' || Auth::user()->role == 'cajero')
            <v-list-item onclick="window.location.href = 'corte';" @click="">
                <v-list-item-action><v-icon>attach_money</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Corte</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif
        
        @if (Auth::user()->role == 'admin' || Auth::user()->role == 'cajero')
            <v-list-item onclick="window.location.href = 'ventas';" @click="">
                <v-list-item-action><v-icon>shopping_cart</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Ventas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'admin' || Auth::user()->role == 'cajero')
            <v-list-item onclick="window.location.href = 'ventas_del_dia';" @click="">
                <v-list-item-action><v-icon>today</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Ventas del Día</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

        @if (Auth::user()->role == 'admin')
            <v-list-item onclick="window.location.href = 'reporte_ventas';" @click="">
                <v-list-item-action><v-icon>show_chart</v-icon></v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>Reporte de Ventas</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        @endif

    </v-list>
</v-navigation-drawer>