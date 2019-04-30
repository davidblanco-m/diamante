<v-navigation-drawer
      clipped
      fixed
      v-model="showSidebar"
      app
      dark
    >
    <v-list dense>
        
        <v-list-tile @click="window.location.href = 'marcas';">
            <v-list-tile-action><v-icon>loyalty</v-icon></v-list-tile-action>
            <v-list-tile-content>
                <v-list-tile-title>Marcas</v-list-tile-title>
            </v-list-tile-content>
        </v-list-tile>

        <v-list-tile @click="window.location.href = 'productos';">
            <v-list-tile-action><v-icon>storage</v-icon></v-list-tile-action>
            <v-list-tile-content>
                <v-list-tile-title>Productos</v-list-tile-title>
            </v-list-tile-content>
        </v-list-tile>

    </v-list>
</v-navigation-drawer>