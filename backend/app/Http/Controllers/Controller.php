<?php

namespace App\Http\Controllers;

abstract class Controller
{
    protected function successResponse(mixed $data, int $status = 200): \Illuminate\Http\JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $data,
        ], $status);
    }

    protected function createdResponse(mixed $data): \Illuminate\Http\JsonResponse
    {
        return $this->successResponse($data, 201);
    }

    protected function paginatedResponse(\Illuminate\Contracts\Pagination\LengthAwarePaginator $paginator): \Illuminate\Http\JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $paginator->items(),
            'meta' => [
                'page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'total_pages' => $paginator->lastPage(),
            ],
        ]);
    }

    protected function okResponse(mixed $data = null): \Illuminate\Http\JsonResponse
    {
        return $this->successResponse($data);
    }

    protected function errorResponse(string $code, string $message, int $status = 400): \Illuminate\Http\JsonResponse
    {
        return response()->json([
            'success' => false,
            'error' => [
                'code' => $code,
                'message' => $message,
            ],
        ], $status);
    }

    protected function notFoundResponse(string $message = 'Resource not found'): \Illuminate\Http\JsonResponse
    {
        return $this->errorResponse('NOT_FOUND', $message, 404);
    }

    protected function forbiddenResponse(string $message = 'Forbidden'): \Illuminate\Http\JsonResponse
    {
        return $this->errorResponse('FORBIDDEN', $message, 403);
    }
}
