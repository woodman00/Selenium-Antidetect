// Эмулируем структуру объекта window.chrome, как у стандартного браузера
window.chrome = {
    app: {
        isInstalled: false,
        InstallState: { DISABLED: 'disabled', INSTALLED: 'installed', NOT_INSTALLED: 'not_installed' },
        runningState: () => 'cannot_run'
    },
    runtime: {
        OnConnect: { addListener: () => {}, removeListener: () => {} },
        onMessage: { addListener: () => {}, removeListener: () => {} },
        connect: () => {},
        sendMessage: () => {}
    }
};