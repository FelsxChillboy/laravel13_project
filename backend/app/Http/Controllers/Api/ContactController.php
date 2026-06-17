<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Profile;

class ContactController extends Controller
{
    public function index()
    {
        $profile = Profile::first();

        return $this->okResponse($profile);
    }

    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subjek' => 'required|string|max:255',
            'pesan' => 'required|string',
        ]);

        $contact = Contact::create($validated);

        return $this->createdResponse($contact);
    }
}
