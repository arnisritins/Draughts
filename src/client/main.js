import { mount } from 'svelte';
import { startSession, socket } from './services/socket.js';
import App from './App.svelte';
import './style.css';

const targetElement = document.getElementById('app');

try {
    await startSession();
    socket.connect();

    mount(App, {
        target: targetElement,
    });
}
catch (error) {
    console.error(error);
    targetElement.innerText = 'Failed to initialize app.';
}
