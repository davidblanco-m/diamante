<v-app-bar app fixed clipped-left dark>
    <v-app-bar-nav-icon @click.stop="showSidebar = !showSidebar"></v-app-bar-nav-icon>
    <v-toolbar-title onclick="location.href='./';" style="cursor: pointer;">
        <img src="img/logo_white.png" height="15px" />&nbsp;
        Diamante
    </v-toolbar-title>
    <v-spacer></v-spacer>
    <v-btn icon onclick="document.logoutForm.submit()" @click="">
        <v-icon>exit_to_app</v-icon>
    </v-btn>
</v-app-bar>

<form name="logoutForm" action="{{ route('logout') }}" method="POST" style="display: none;">
    @csrf
</form>