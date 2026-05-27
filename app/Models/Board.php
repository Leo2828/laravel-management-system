<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Policies\BoardPolicy;
use Illuminate\Database\Eloquent\Attributes\UsePolicy;

#[UsePolicy(BoardPolicy::class)]
class Board extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected $fillable = [
        'name',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function columns()
    {
        return $this->hasMany(Column::class)
            ->orderBy('position');
    }
}
