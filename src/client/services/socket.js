const response = await fetch('/session');

if (!response.ok) {
    throw new Error('Unable to start player session');
}

export const socket = io();
