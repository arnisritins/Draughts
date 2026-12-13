import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
    plugins: [svelte()],
    envPrefix: ['PUBLIC_'],

    root: 'src/client',
    envDir: '../..',

    base: '/',

    build: {
        outDir: '../../dist',
        emptyOutDir: true,
    },

    server: {
        port: 3333,
    },
});
