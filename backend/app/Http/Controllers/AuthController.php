<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Laravel\Sanctum\PersonalAccessToken;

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

            //Generar un refresh token con tiempo de vida de 30 dias
            $refreshToken = $usuario->createToken('refresh-token-name', ['*'], now()->addDays(30))->plainTextToken;

            // // Crear la cookie para almacenar el token
            // $cookie = cookie('token', $token, 60 * 24, null, null, true, true); // 1 día, secure, httpOnly



            // Devolver el token y los datos del usuario
            return response()->json([
                'token' => $token,
                'refresh_token' => $refreshToken,
                'usuario' => [
                    'id' => $usuario->id_usuario, // Asegúrate de que este campo exista en tu modelo
                    'nombre' => $usuario->nombre,
                    'apellido' => $usuario->apellido,
                    'dni' => $usuario->dni,
                    'rol' => $usuario->rol,
                ]
            ], 200);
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

    public function refreshToken(Request $request)
    {

        try {
            // Validar la solicitud
            $validator = Validator::make($request->all(), [
                'refresh_token' => 'required',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            // Obtener el refresh token
            $refreshToken = $request->refresh_token;

            // Buscar el token en la base de datos usando Sanctum
            $tokenData = PersonalAccessToken::where('token', hash('sha256', $refreshToken))->first();

            if (!$tokenData) {
                return response()->json(['error' => 'Refresh token no válido'], 401);
            }

            // Obtener el usuario asociado
            $usuario = Usuario::find($tokenData->tokenable_id);

            if (!$usuario) {
                return response()->json(['error' => 'Usuario no encontrado'], 404);
            }

            // Eliminar el refresh token anterior
            $tokenData->delete();

            // Crear un nuevo token (Access Token) con tiempo de vida de 5 horas
            $newAccessToken = $usuario->createToken('access-token', ['*'], now()->addHours(5))->plainTextToken;

            // Crear un nuevo token (Access Token) con tiempo de vida de 1 minuto
            //$newAccessToken = $usuario->createToken('access-token', ['  *'], now()->addMinutes(1))->plainTextToken;

            // Generar un nuevo refresh token
            $newRefreshToken = $usuario->createToken('refresh-token', ['*'], now()->addDays(7))->plainTextToken;

            return response()->json([
                'access_token' => $newAccessToken,
                'refresh_token' => $newRefreshToken,
            ], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al refrescar el token', 'details' => $e->getMessage()], 500);
        }
    }
}
