<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBoardRequest;
use Illuminate\Http\Request;
use App\Models\Board;
use App\Models\User;
use Symfony\Component\HttpFoundation\JsonResponse;

class BoardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $user = auth()->user();
        $boards = $user->boards;
        return response()->json($boards, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBoardRequest $request, User $user)
    {
        $boardData = $request->validated();
        $userId = $user->id;

        try {
            $board = new Board;
            $board->fill($boardData);
            $board->user_id = $userId;
            $board->save();

            return response()->json($board, 200);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'Board creation failed!'
            ], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
