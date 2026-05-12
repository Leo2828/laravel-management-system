<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $isOwner = $request->user()?->id === $this->id;

        return [
            'username' => $this->username,

            'email' => $this->when(
                $isOwner,
                $this->email
            ),

            'password' => $this->when(
                $isOwner,
                $this->password
            ),

            'is_admin' => $this->when(
                $isOwner,
                $this->is_admin
            ),
        ];
    }
}
