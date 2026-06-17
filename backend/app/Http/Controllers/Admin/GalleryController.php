<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreGalleryRequest;
use App\Models\Gallery;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    public function index()
    {
        return $this->paginatedResponse(Gallery::latest()->paginate(12));
    }

    public function store(StoreGalleryRequest $request)
    {
        $validated = $request->validated();
        $validated['gambar'] = $request->file('gambar')->store('galleries', 'public');

        $gallery = Gallery::create($validated);
        return $this->createdResponse($gallery);
    }

    public function edit(Gallery $gallery)
    {
        return $this->okResponse($gallery);
    }

    public function update(StoreGalleryRequest $request, Gallery $gallery)
    {
        $validated = $request->validated();

        if ($request->hasFile('gambar')) {
            if ($gallery->gambar) {
                Storage::disk('public')->delete($gallery->gambar);
            }
            $validated['gambar'] = $request->file('gambar')->store('galleries', 'public');
        }

        $gallery->update($validated);
        return $this->okResponse($gallery);
    }

    public function destroy(Gallery $gallery)
    {
        if ($gallery->gambar) {
            Storage::disk('public')->delete($gallery->gambar);
        }

        $gallery->delete();
        return $this->okResponse(null);
    }
}
