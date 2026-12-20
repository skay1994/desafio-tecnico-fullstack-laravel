<?php

use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia as Assert;

test('missing page renders the app error page with 404 status', function () {
    $this->get('/nao-existe')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page
            ->component('error')
            ->where('status', 404));
});

test('supported error statuses render the app error page', function (int $status) {
    Route::get("/test-error-{$status}", fn () => abort($status));

    $this->get("/test-error-{$status}")
        ->assertStatus($status)
        ->assertInertia(fn (Assert $page) => $page
            ->component('error')
            ->where('status', $status));
})->with([403, 419, 500, 503]);

test('validation errors are not intercepted by the error page', function () {
    Route::get('/test-error-422', fn () => response()->json([
        'message' => 'Dados inválidos.',
        'errors' => ['email' => ['Informe um e-mail válido.']],
    ], 422));

    $this->withHeader('X-Inertia', 'true')
        ->get('/test-error-422')
        ->assertStatus(422)
        ->assertJson([
            'message' => 'Dados inválidos.',
            'errors' => ['email' => ['Informe um e-mail válido.']],
        ]);
});

test('json requests keep the default json error response', function () {
    $this->getJson('/nao-existe')
        ->assertNotFound()
        ->assertJsonStructure(['message']);
});
