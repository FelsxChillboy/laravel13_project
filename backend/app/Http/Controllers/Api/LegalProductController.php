<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LegalProduct;

class LegalProductController extends Controller
{
    public function index()
    {
        return $this->paginatedResponse(
            LegalProduct::published()->terbaru()->paginate(12)
        );
    }

    public function show(LegalProduct $legalProduct)
    {
        if (!$legalProduct->isPublished()) {
            return $this->notFoundResponse('Produk hukum tidak ditemukan');
        }

        return $this->okResponse($legalProduct);
    }
}
