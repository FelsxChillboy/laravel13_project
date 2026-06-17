<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreCategoryRequest;
use App\Models\Category;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function index()
    {
        return $this->okResponse(Category::withCount('news')->latest()->get());
    }

    public function store(StoreCategoryRequest $request)
    {
        $validated = $request->validated();
        $validated['slug'] = Str::slug($validated['nama']);

        $category = Category::create($validated);
        return $this->createdResponse($category);
    }

    public function edit(Category $category)
    {
        return $this->okResponse($category);
    }

    public function update(StoreCategoryRequest $request, Category $category)
    {
        $validated = $request->validated();
        $validated['slug'] = Str::slug($validated['nama']);

        $category->update($validated);
        return $this->okResponse($category);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return $this->okResponse(null);
    }
}
