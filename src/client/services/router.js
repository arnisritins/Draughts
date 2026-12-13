import { writable } from 'svelte/store';
import Home from '../components/pages/Home.svelte';
import Demo from '../components/pages/game/Demo.svelte';
import New from '../components/pages/game/New.svelte';
import Game from '../components/pages/game/Game.svelte';

// Allowed routes
export const routes = [
    {
        pattern: /^\/$/,
        component: Home,
    },
    {
        pattern: /^\/game\/demo$/,
        component: Demo,
    },
    {
        pattern: /^\/game\/new$/,
        component: New,
    },
    {
        pattern: /^\/game\/(?<id>[^/]+)$/,
        component: Game,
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
