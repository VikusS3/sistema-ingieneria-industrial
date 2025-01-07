<?php

return [

    'paths' => ['api/*', 'sanctum/csrf-cookie', 'broadcasting/*', '/storage/*', 'reporte/*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        'http://localhost:3000',
        'http://localhost:3001',
        'https://sistema-ingieneria-industrial-alpha.vercel.app'
    ],


    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => ['*'],

    'max_age' => 0,

    'supports_credentials' => true,


];
