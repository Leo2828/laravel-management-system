<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Http\Requests\UpdateUserRequest;
use Exception;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\JsonResponse;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $users = User::all();
        return response()->json($users, 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): JsonResponse
    {
        try {
            $users = User::findOrFail($id);
            return response()->json($users, 201);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'User search failed!'
            ], 404);
        }

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, string $id): JsonResponse
    {
        $userData = $request->validated();

        try {
            $user = User::findOrFail($id);
            $user->update($userData);
            $user->password = Hash::make(123);
            $user->save();

            return response()->json($user, 200);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'User update failed!'
            ], 400);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        $user = User::findOrFail($id);

        $this->authorize('delete', $user);

        try {
            $removedUser = User::destroy($id);
            if (!$removedUser) {
                throw new Exception();
            }
            return response()->json(null, 204);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'User delete failed!'
            ], 400);
        }
    }
}
