<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Auth; 
use App\Usuario; 

class UsuariosController extends Controller{
    
	public function __construct(){
        $this->middleware('auth');
        $this->middleware('role:super');
    }

    public function usuarios(){
        return view('usuarios.usuarios');
    }

    public function getList(){
        return [
        	'usuarioList'      	=> Usuario::where('status', request('status'))->orderBy('name')->get(),
            'usuario_session'	=> Auth::user()
        ];
    }

    public function insert(){
        $exists              = $this->usuarioExists(request('usuario')['username'], request('usuario')['email']);

        if($exists==""){
            $usuario                   = request('usuario');
            $usuario['password']       = bcrypt($usuario['password']);
            Usuario::create($usuario);
        }else{
            return $exists;
        }
    	
    }

    public function usuarioExists($username, $email){
        $usernameExist  = Usuario::where('username', $username)->first();
        $emailExist     = Usuario::where('email', $email)->first();
        $msg            = "";

        if($usernameExist && $emailExist){
            $msg = "El usuario y correo ya existen, favor de escribir otro";    
        }else if($usernameExist){
            $msg = "El usuario ya existe, favor de escribir otro";    
        }else if($emailExist){
            $msg = "El correo ya existe, favor de escribir otro";
        }
        return $msg;
    }

    public function get(){
        return Usuario::find(request('id_usuario'));
    }

    public function update(){
        $usuario           	= Usuario::find(request('usuario')['id_usuario']);
    	$new_usuario 		= request('usuario');

    	if($new_usuario['password'] === 'Es secreto, no podemos mostrar la contraseña'){ // dont change the password
			unset($new_usuario['password']);
    	}else{ //  change the password
    		$new_usuario['password'] = bcrypt($new_usuario['password']);    		
    	}

        $usuario->update($new_usuario);

        return '';
    }

    public function delete(){
        return Usuario::where('id_usuario', request('id_usuario'))->delete();
	}

}
