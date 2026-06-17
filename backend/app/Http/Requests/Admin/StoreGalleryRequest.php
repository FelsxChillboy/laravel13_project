<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreGalleryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'is_featured' => 'nullable|boolean',
        ];

        if ($this->isMethod('POST')) {
            $rules['gambar'] = 'required|image|max:2048';
        } else {
            $rules['gambar'] = 'nullable|image|max:2048';
        }

        return $rules;
    }
}
