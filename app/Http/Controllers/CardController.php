<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCardRequest;
use App\Http\Requests\UpdateCardRequest;
use App\Models\Card;
use App\Models\Column;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CardController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCardRequest $request, Column $column): JsonResponse
    {
        $this->authorize('create', [Card::class, $column]);
        $cardData = $request->validated();
        $columnId = $column->id;

        try {
            $card = new Card();
            $card->fill($cardData);
            $card->column_id = $columnId;
            $card->save();

            return response()->json($card, 200);
        } catch(\Exception $ex) {
            return response()->json([
                'message' => 'Card creation failed!'
            ], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Column $column, Card $card): JsonResponse
    {
        $this->authorize('view', $column);
        return response()->json($card);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCardRequest $request, Column $column, Card $card): JsonResponse
    {
        $this->authorize('update', $column);
        $card->update($request->validated());
        return response()->json($card);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Column $column, Card $card): JsonResponse
    {
        $this->authorize('delete', $column);
        $card->delete();
        return response()->json(null, 204);
    }
}
