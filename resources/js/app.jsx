import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);

        // Hide and remove the splash screen after app mounts
        setTimeout(() => {
            const splash = document.getElementById('global-splash');
            if (splash) {
                splash.classList.add('hidden');
                setTimeout(() => splash.remove(), 500); // Wait for CSS transition
            }
        }, 100);
    },
    progress: {
        color: '#4B5563',
    },
});
