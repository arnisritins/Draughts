import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
    plugins: [svelte()],

    root: 'src/client',
    envDir: '../..',
    base: '/',

    build: {
        outDir: '../../dist',
        emptyOutDir: true,
    },

    server: {
        port: 3333,
        proxy: {
            '/session': {
                target: 'http://localhost:3000',
            },
            '/socket.io': {
                target: 'http://localhost:3000',
                ws: true,
            },
        },
    },
});
