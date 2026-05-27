<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Policies\CardPolicy;
use Illuminate\Database\Eloquent\Attributes\UsePolicy;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[UsePolicy(CardPolicy::class)]
class Card extends Model
{
     /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected $fillable = [
        'title',
        'description',
        'position'
    ];

    public function column(): BelongsTo
    {
        return $this->belongsTo(Column::class);
    }
}
