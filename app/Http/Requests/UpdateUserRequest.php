<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use App\Models\User;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class UpdateUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = User::find($this->route('user'));

        if (!$user) {
            return false;
        }

        return $this->user()->can('update', $user);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $userId = $this->route()->parameter('user');

        try {
            User::findOrFail($userId);
        } catch (ModelNotFoundException $e) {
            abort(response()->json([
                'message' => 'User not found!',
                'status' => false
            ], 404));
        }

        return [
            "username" => "required|alpha_dash|unique:users,username,$userId",
            "email" => "required|email|unique:users,email,{$userId}",
            "password" => "nullable|string",
        ];
    }
}
