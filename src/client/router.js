import { writable } from 'svelte/store';

import Home from './components/pages/Home.svelte';
import About from './components/pages/About.svelte';
import New from './components/pages/game/New.svelte';
import Game from './components/pages/game/Game.svelte';
import Demo from './components/pages/game/Demo.svelte';

// Allowed routes
export const routes = [
    {
        pattern: /^\/$/,
        component: Home,
    },
    {
        pattern: /^\/about$/,
        component: About,
    },
    {
        pattern: /^\/game\/new$/,
        component: New,
    },
    {
        pattern: /^\/game\/(?<id>[^/]+)$/,
        component: Game,
    },
    {
        pattern: /^\/demo$/,
        component: Demo,
    },
];

export const route = writable(getRoute());

export function navigate(path) {
    history.pushState({}, '', path);
    route.set(getRoute());
}

function getRoute() {
    const path = window.location.pathname;

    for (const route of routes) {
        const match = path.match(route.pattern);
        if (match) {
            return {
                component: route.component,
                props: match.groups ?? {},
            };
        }
    }

    return null;
}

window.addEventListener('popstate', () => {
    route.set(getRoute());
});
