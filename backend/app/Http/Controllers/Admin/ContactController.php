<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;

class ContactController extends Controller
{
    public function index()
    {
        return $this->paginatedResponse(Contact::latest()->paginate(15));
    }

    public function show(Contact $contact)
    {
        if (! $contact->is_read) {
            $contact->update(['is_read' => true]);
        }

        return $this->okResponse($contact);
    }

    public function destroy(Contact $contact)
    {
        $contact->delete();
        return $this->okResponse(null);
    }
}
