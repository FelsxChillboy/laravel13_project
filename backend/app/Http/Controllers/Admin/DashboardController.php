<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Gallery;
use App\Models\News;

class DashboardController extends Controller
{
    public function index()
    {
        return $this->okResponse([
            'total_berita' => News::count(),
            'total_gallery' => Gallery::count(),
            'pesan_belum_dibaca' => Contact::belumDibaca()->count(),
            'total_pesan' => Contact::count(),
            'berita_terbaru' => News::latest()->take(5)->get(),
            'pesan_terbaru' => Contact::latest()->take(5)->get(),
        ]);
    }
}
