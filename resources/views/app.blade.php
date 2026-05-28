<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
        
        <style>
            #global-splash {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background-color: rgba(255, 255, 255, 0.85);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 99999;
                transition: opacity 0.5s ease-out, visibility 0.5s ease-out;
            }
            #global-splash::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background-image: url('/logo.svg');
                background-size: 150px;
                background-repeat: repeat;
                opacity: 0.08; /* The opacity of the background image */
                z-index: -1;
            }
            #global-splash.hidden {
                opacity: 0;
                visibility: hidden;
            }
            .splash-logo {
                width: 150px;
                animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.05); opacity: .8; }
            }
            .splash-text {
                margin-top: 1.5rem;
                font-family: 'figtree', sans-serif;
                font-size: 1.5rem;
                font-weight: 600;
                color: #10B981;
                letter-spacing: 0.05em;
            }
            @media (prefers-color-scheme: dark) {
                #global-splash { background-color: rgba(17, 24, 39, 0.85); }
                .splash-text { color: #34D399; }
            }
        </style>
    </head>
    <body class="font-sans antialiased">
        <div id="global-splash">
            <img src="/logo.svg" alt="Logo" class="splash-logo">
            <div class="splash-text">{{ config('app.name', 'Laravel') }}</div>
        </div>
        @inertia
    </body>
</html>
