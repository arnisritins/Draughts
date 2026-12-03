import { defineConfig } from 'vite';

export default defineConfig({
    root: 'src/client',
    base: '/Draughts/',
    server: {
        port: 3333,
    },
});
