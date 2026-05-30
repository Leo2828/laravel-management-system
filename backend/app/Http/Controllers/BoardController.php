<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBoardRequest;
use App\Http\Requests\UpdateBoardRequest;
use Illuminate\Http\Request;
use App\Models\Board;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\JsonResponse;

class BoardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $user = Auth::user();
        $boards = $user->boards;
        return response()->json($boards, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBoardRequest $request): JsonResponse
    {
        $boardData = $request->validated();
        $user = Auth::user();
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
    public function show(Board $board): JsonResponse
    {
        $this->authorize('view', $board);
        $board->load([
            'columns.cards'
        ]);
        return response()->json($board);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBoardRequest $request, Board $board): JsonResponse
    {
        $this->authorize('update', $board);
        $board->update($request->validated());
        return response()->json($board);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Board $board): JsonResponse
    {
        $this->authorize('delete', $board);
        $board->delete();
        return response()->json(null, 204);
    }
}
