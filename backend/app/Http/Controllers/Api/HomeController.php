<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use App\Models\News;

class HomeController extends Controller
{
    public function index()
    {
        $beritaTerbaru = News::published()->terbaru()->take(3)->get();
        $galleryTerbaru = Gallery::latest()->take(4)->get();

        return $this->okResponse([
            'berita_terbaru' => $beritaTerbaru,
            'gallery_terbaru' => $galleryTerbaru,
        ]);
    }
}
