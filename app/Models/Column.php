<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Policies\ColumnPolicy;
use Illuminate\Database\Eloquent\Attributes\UsePolicy;

#[UsePolicy(ColumnPolicy::class)]
class Column extends Model
{
    //
}
