<v-navigation-drawer
      clipped
      fixed
      v-model="showSidebar"
      app
      dark
    >
    <v-list dense>
        
        @if (Auth::user()->role == 'admin')
            <v-list-tile onclick="window.location.href = 'marcas';" @click="">
                <v-list-tile-action><v-icon>loyalty</v-icon></v-list-tile-action>
                <v-list-tile-content>
                    <v-list-tile-title>Marcas</v-list-tile-title>
                </v-list-tile-content>
            </v-list-tile>
        @endif
        
        @if (Auth::user()->role == 'admin')
            <v-list-tile onclick="window.location.href = 'productos';" @click="">
                <v-list-tile-action><v-icon>storage</v-icon></v-list-tile-action>
                <v-list-tile-content>
                    <v-list-tile-title>Productos</v-list-tile-title>
                </v-list-tile-content>
            </v-list-tile>
        @endif

        @if (Auth::user()->role == 'admin')
            <v-list-tile onclick="window.location.href = 'corte';" @click="">
                <v-list-tile-action><v-icon>attach_money</v-icon></v-list-tile-action>
                <v-list-tile-content>
                    <v-list-tile-title>Corte</v-list-tile-title>
                </v-list-tile-content>
            </v-list-tile>
        @endif
        
        @if (Auth::user()->role == 'admin' || Auth::user()->role == 'cajero')
            <v-list-tile onclick="window.location.href = 'ventas';" @click="">
                <v-list-tile-action><v-icon>shopping_cart</v-icon></v-list-tile-action>
                <v-list-tile-content>
                    <v-list-tile-title>Ventas</v-list-tile-title>
                </v-list-tile-content>
            </v-list-tile>
        @endif

        @if (Auth::user()->role == 'admin')
            <v-list-tile onclick="window.location.href = 'reporte_ventas';" @click="">
                <v-list-tile-action><v-icon>show_chart</v-icon></v-list-tile-action>
                <v-list-tile-content>
                    <v-list-tile-title>Reporte de Ventas</v-list-tile-title>
                </v-list-tile-content>
            </v-list-tile>
        @endif

    </v-list>
</v-navigation-drawer>