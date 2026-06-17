<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreNewsRequest;
use App\Models\News;
use App\Services\NewsService;

class NewsController extends Controller
{
    public function __construct(
        private readonly NewsService $newsService
    ) {}

    public function index()
    {
        return $this->paginatedResponse($this->newsService->listAll());
    }

    public function edit(News $news)
    {
        $news->load('kategori');
        return $this->okResponse($news);
    }

    public function store(StoreNewsRequest $request)
    {
        $news = $this->newsService->create(
            $request->validated(),
            $request->hasFile('gambar') ? $request->file('gambar') : null
        );

        return $this->createdResponse($news);
    }

    public function update(StoreNewsRequest $request, News $news)
    {
        $news = $this->newsService->update(
            $news,
            $request->validated(),
            $request->hasFile('gambar') ? $request->file('gambar') : null
        );

        return $this->okResponse($news);
    }

    public function destroy(News $news)
    {
        $this->newsService->delete($news);
        return $this->okResponse(null);
    }
}
