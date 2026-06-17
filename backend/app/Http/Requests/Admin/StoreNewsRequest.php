<?php

namespace App\Http\Requests\Admin;

use App\Enums\NewsStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class StoreNewsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'excerpt' => 'nullable|string',
            'kategori_id' => 'nullable|exists:categories,id',
            'penulis' => 'nullable|string|max:255',
            'status' => ['required', new Enum(NewsStatus::class)],
            'gambar' => 'nullable|image|max:2048',
        ];
    }
}
