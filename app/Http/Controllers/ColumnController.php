<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreColumnRequest;
use App\Http\Requests\UpdateColumnRequest;
use App\Models\Board;
use App\Models\Column;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ColumnController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreColumnRequest $request, Board $board): JsonResponse
    {
        $this->authorize('create', [Column::class, $board]);
        $columnData = $request->validated();
        $boardId = $board->id;

        try {
            $column = new Column;
            $column->fill($columnData);
            $column->board_id = $boardId;
            $column->save();

            return response()->json($column, 200);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'Column creation failed!'
            ], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Board $board, Column $column): JsonResponse
    {
        $this->authorize('view', $column);
        return response()->json($column);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateColumnRequest $request, Board $board, Column $column): JsonResponse
    {
        $this->authorize('update', $column);
        $column->update($request->validated());
        return response()->json($column);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Board $board, Column $column): JsonResponse
    {
        $this->authorize('delete', $column);
        $column->delete();
        return response()->json(null, 204);
    }
}
