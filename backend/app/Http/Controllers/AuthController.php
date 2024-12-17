<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        try {
            // Validar la solicitud
            $validator = Validator::make($request->all(), [
                'dni' => 'required|digits:8',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            // Intentar encontrar al usuario
            $usuario = Usuario::where('dni', $request->dni)->first();

            if (!$usuario) {
                return response()->json(['error' => 'Usuario no encontrado'], 404);
            }

            // Verificar si el usuario está activo
            if ($usuario->estado !== 'activo') {
                return response()->json(['error' => 'Usuario inactivo'], 403);
            }

            // Autenticar al usuario
            Auth::login($usuario);

            // Generar un token con tiempo de vida de 5 horas
            $token = $usuario->createToken('token-name', ['*'], now()->addHours(5))->plainTextToken;

            // Crear la cookie para almacenar el token
            $cookie = cookie('token', $token, 60 * 24, null, null, true, true); // 1 día, secure, httpOnly



            // Devolver el token y los datos del usuario
            return response()->json([
                'token' => $token,
                'usuario' => [
                    'id' => $usuario->id_usuario, // Asegúrate de que este campo exista en tu modelo
                    'nombre' => $usuario->nombre,
                    'apellido' => $usuario->apellido,
                    'dni' => $usuario->dni,
                    'rol' => $usuario->rol,
                ]
            ], 200)->withCookie($cookie);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al iniciar sesión', 'details' => $e->getMessage()], 500);
        }
    }

    public function logout(Request $request)
    {
        try {
            // Revocar el token de autenticación
            $request->user()->currentAccessToken()->delete();

            // Eliminar la cookie
            $cookie = cookie('token', null);

            return response()->json(['message' => 'Sesión cerrada'], 200)->withCookie($cookie);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al cerrar sesión', 'details' => $e->getMessage()], 500);
        }
    }
}
