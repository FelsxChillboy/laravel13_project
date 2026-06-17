<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\News;

class NewsController extends Controller
{
    public function index()
    {
        $query = News::published()->terbaru();

        if ($slug = request('kategori')) {
            $kategori = Category::where('slug', $slug)->first();
            if ($kategori) {
                $query->where('kategori_id', $kategori->id);
            }
        }

        if ($cari = request('cari')) {
            $query->where(function ($q) use ($cari) {
                $q->where('judul', 'like', "%{$cari}%")
                  ->orWhere('konten', 'like', "%{$cari}%");
            });
        }

        return $this->paginatedResponse($query->paginate(9));
    }

    public function show($slug)
    {
        $news = News::published()->where('slug', $slug)->first();

        if (! $news) {
            return $this->notFoundResponse('Berita tidak ditemukan');
        }

        $related = News::published()
            ->where('kategori_id', $news->kategori_id)
            ->where('id', '!=', $news->id)
            ->terbaru()
            ->take(3)
            ->get();

        return $this->okResponse([
            'news' => $news,
            'related' => $related,
        ]);
    }
}
