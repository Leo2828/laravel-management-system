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
                'message' => 'User registration failed!'
            ], 400);
        }
    }

    public function login(Request $request): JsonResponse
    {
        $userData = $request->only(['email', 'password']);

        if(!Auth::attempt($userData)) {
            return response()->json([
                'message' => 'Login failed!'
            ], 401);
        }

        $user = Auth::user();

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        try{
            $request->user()->tokens()->delete();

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
