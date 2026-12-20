<?php

use Inertia\Testing\AssertableInertia as Assert;

test('missing page renders the app error page with 404 status', function () {
    $this->get('/nao-existe')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page
            ->component('error')
            ->where('status', 404));
});

test('json requests keep the default json error response', function () {
    $this->getJson('/nao-existe')
        ->assertNotFound()
        ->assertJsonStructure(['message']);
});
