<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'nama' => 'required|string|max:255|unique:categories,nama',
        ];

        $categoryId = $this->route('category');
        if ($categoryId) {
            $id = $categoryId instanceof \App\Models\Category ? $categoryId->id : $categoryId;
            $rules['nama'] = 'required|string|max:255|unique:categories,nama,' . $id;
        }

        return $rules;
    }
}
