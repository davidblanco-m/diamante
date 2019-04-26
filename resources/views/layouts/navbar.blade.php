<v-toolbar app fixed clipped-left dark>
    <v-toolbar-side-icon @click.stop="showSidebar = !showSidebar"></v-toolbar-side-icon>
    <v-toolbar-title>Diamante</v-toolbar-title>
    <v-spacer></v-spacer>
    <v-btn icon @click="$('#logout-form').submit()">
    	<v-icon>exit_to_app</v-icon>
    </v-btn>
</v-toolbar>

<form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
    @csrf
</form>