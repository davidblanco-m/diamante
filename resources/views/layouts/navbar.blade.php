<v-app-bar app fixed clipped-left dark>
    <v-app-bar-nav-icon @click.stop="showSidebar = !showSidebar"></v-app-bar-nav-icon>
    <v-toolbar-title onclick="location.href='./';" style="cursor: pointer;">
        @if (env('STORE_LOGO_WHITE') != '')
            <img src="{{ env('STORE_LOGO_WHITE') }}" height="15px" />&nbsp;
        @endif
        {{ env('STORE_NAME') }}
    </v-toolbar-title>
    <v-spacer></v-spacer>
    <v-btn icon onclick="document.logoutForm.submit()" @click="">
        <v-icon>exit_to_app</v-icon>
    </v-btn>
</v-app-bar>

<form name="logoutForm" action="{{ route('logout') }}" method="POST" style="display: none;">
    @csrf
</form>