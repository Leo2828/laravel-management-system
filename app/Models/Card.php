<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Policies\CardPolicy;
use Illuminate\Database\Eloquent\Attributes\UsePolicy;

#[UsePolicy(CardPolicy::class)]
class Card extends Model
{
    //
}
