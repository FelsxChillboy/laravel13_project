<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Profile;

class ProfileController extends Controller
{
    public function index()
    {
        $profile = Profile::first();

        if (! $profile) {
            return $this->notFoundResponse('Profile not found');
        }

        return $this->okResponse($profile);
    }
}
