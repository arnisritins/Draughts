import { defineConfig } from 'vite';

export default defineConfig({
    root: 'src/client',

    base: '/Draughts',

    build: {
        outDir: '../../dist',
        emptyOutDir: true,
    },

    server: {
        port: 3333,
    },
});
