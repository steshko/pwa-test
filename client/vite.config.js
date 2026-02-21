import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {VitePWA} from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), VitePWA({
        registerType: 'autoUpdate',
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        devOptions: {
            enabled: true,
            type: 'module'
        },
        manifest: {
            name: 'Test PWA',
            short_name: 'PWA',
            start_url: '/',
            display: 'standalone',
            background_color: '#ffffff',
            theme_color: '#646cff',
            icons: [{
                src: '/icon-192.png', sizes: '192x192', type: 'image/png'
            }, {
                src: '/icon-512.png', sizes: '512x512', type: 'image/png'
            }]
        }
    })],
})
