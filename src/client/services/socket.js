let initialization;

export async function startSession() {
    initialization ??= fetch('/session').then(res => {
        if (!res.ok) {
            throw new Error('Unable to start player session');
        }
    });

    await initialization;
}

export const socket = io({
    autoConnect: false,
});
