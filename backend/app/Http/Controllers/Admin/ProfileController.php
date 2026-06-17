<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateProfileRequest;
use App\Models\Profile;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    public function edit()
    {
        $profile = Profile::first();

        if (! $profile) {
            return $this->notFoundResponse('Profile tidak ditemukan.');
        }

        return $this->okResponse($profile);
    }

    public function update(UpdateProfileRequest $request)
    {
        $profile = Profile::first();

        if (! $profile) {
            return $this->notFoundResponse('Profile tidak ditemukan.');
        }

        $validated = $request->validated();

        if ($request->hasFile('logo')) {
            if ($profile->logo) {
                Storage::disk('public')->delete($profile->logo);
            }
            $validated['logo'] = $request->file('logo')->store('profile', 'public');
        }

        if ($request->hasFile('favicon')) {
            if ($profile->favicon) {
                Storage::disk('public')->delete($profile->favicon);
            }
            $validated['favicon'] = $request->file('favicon')->store('profile', 'public');
        }

        $profile->update($validated);
        return $this->okResponse($profile);
    }
}
