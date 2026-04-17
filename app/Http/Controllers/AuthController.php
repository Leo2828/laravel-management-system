<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Models\User;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\JsonResponse;

class AuthController extends Controller
{
    public function register(StoreUserRequest $request): JsonResponse
    {
        $userData = $request->validated();

        try {
            $user = new User();
            $user->fill($userData);
            $user->password = Hash::make($request->password);
            $user->save();

            return response()->json($user, 200);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'User register failed!'
            ], 400);
        }
    }

    public function login(Request $request): JsonResponse
    {
        // Recuperar o email e a senha
        $userData = $request->only('email', 'password');

        // Validar o email e a senha
        if(!Auth::attempt($userData)) {
            return response()->json([
                'message' => 'Login failed!'
            ], 401);
        }

        // Pegar os dados do usuário
        $user = Auth::user();

        // Criar o token
        $token = $user->createToken('api-token')->plainTextToken;


        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }

    public function logout(User $user): JsonResponse
    {
        try{
            $user->tokens()->delete();

            return response()->json([
                'status' => true,
                'message' => 'Successeful logout!'
            ]);

        } catch (Exception $e){
            return response()->json([
                'message' => 'Logout failed!'
            ], 400);
        }
    }
}
