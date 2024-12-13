<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Usuario;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class UsuarioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $usuarios = Usuario::orderBy('estado', 'asc')->get();
            if ($usuarios->isEmpty()) {
                return response()->json(['message' => 'No se encontraron usuarios'], 404);
            }
            return response()->json($usuarios);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los usuarios', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'nombre' => 'required|max:100',
                'apellido' => 'required|max:100',
                'correo' => 'required|email|max:255|unique:usuarios',
                'dni' => 'required|digits:8|unique:usuarios',
                'estado' => 'required|in:activo,inactivo',
                'rol' => 'required|in:admin,usuario,docente'
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            $usuario = Usuario::create($validator->validated());
            return response()->json($usuario, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el usuario', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $usuario = Usuario::find($id);
            if (!$usuario) {
                return response()->json('Usuario no encontrado', 404);
            }
            return response()->json($usuario);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el usuario', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $usuario = Usuario::find($id);
            if (!$usuario) {
                return response()->json('Usuario no encontrado', 404);
            }

            $validator = Validator::make($request->all(), [
                'nombre' => 'sometimes|required|max:50',
                'apellido' => 'sometimes|required|max:50',
                'correo' => 'sometimes|required|email|max:255|unique:usuarios,correo,' . $id . ',id_usuario',
                'dni' => 'sometimes|required|digits:8|unique:usuarios,dni,' . $id . ',id_usuario',
                'estado' => 'sometimes|required|in:activo,inactivo',
                'rol' => 'sometimes|required|in:admin,usuario,docente'
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            $usuario->update($validator->validated());
            return response()->json($usuario);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el usuario', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $usuario = Usuario::find($id);
            if (!$usuario) {
                return response()->json('Usuario no encontrado', 404);
            }
            $usuario->delete();
            return response()->json('Usuario eliminado');
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar el usuario', 'details' => $e->getMessage()], 500);
        }
    }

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

            // Generar un token
            $token = $usuario->createToken('token-name')->plainTextToken;

            $cookie = cookie('token', $token, 60 * 24); // 1 día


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

        Auth::logout();

        // Eliminar la cookie
        return response()->json(['message' => 'Logged out successfully'])
            ->cookie('token', '', time() - 3600, null, null, true, true, false, 'Strict');
    }
}
