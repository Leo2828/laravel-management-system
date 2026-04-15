<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use Exception;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::all();
        return response()->json($users, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserRequest $request)
    {
        $userData = $request->validated();

        try {
            $user = new User();
            $user->fill($userData);
            $user->password = Hash::make(123);
            $user->save();

            return response()->json($user, 200);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'User register failed!'
            ], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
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
    public function update(UpdateUserRequest $request, string $id)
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
    public function destroy(string $id)
    {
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
