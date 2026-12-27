// Das Spiel ist umgezogen: alten Offline-Speicher löschen und dieses Skript abmelden.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('mystic-wizard-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())));
