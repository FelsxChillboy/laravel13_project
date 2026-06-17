<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreLegalProductRequest;
use App\Models\LegalProduct;

class LegalProductController extends Controller
{
    public function index()
    {
        return $this->paginatedResponse(LegalProduct::latest()->paginate(12));
    }

    public function store(StoreLegalProductRequest $request)
    {
        $data = $request->validated();

        if (($data['status'] ?? null) === 'published') {
            $data['published_at'] = now();
        }

        $product = LegalProduct::create($data);
        return $this->createdResponse($product);
    }

    public function edit(LegalProduct $legalProduct)
    {
        return $this->okResponse($legalProduct);
    }

    public function update(StoreLegalProductRequest $request, LegalProduct $legalProduct)
    {
        $data = $request->validated();

        if (($data['status'] ?? null) === 'published' && !$legalProduct->published_at) {
            $data['published_at'] = now();
        }

        $legalProduct->update($data);
        return $this->okResponse($legalProduct->fresh());
    }

    public function destroy(LegalProduct $legalProduct)
    {
        $legalProduct->delete();
        return $this->okResponse(null);
    }
}
