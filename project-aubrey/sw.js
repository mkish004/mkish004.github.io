// Project Aubrey on the Home Screen: keeps the whole game on the phone, so that it starts
// quickly and without the internet. Only the installed app uses this, never a browser tab.
// A new release has a new name here: the app fetches it whole at its next start, while the
// start screen shows, and changes over (head.html). Old and new files are never mixed.
const NAME = 'aubrey-2664b6b3b82c';
const FILES = ["./", "app-192.png", "app-512.png", "index.apple-touch-icon.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.icon.png", "index.js", "index.pck", "index.png", "index.wasm", "manifest.webmanifest"];

self.addEventListener('install', (e) => {
	e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, {cache: 'no-cache'})))));
});

self.addEventListener('message', (e) => {
	if (e.data === 'take over') { self.skipWaiting(); }
});

self.addEventListener('activate', (e) => {
	e.waitUntil(caches.keys()
		.then((all) => Promise.all(all.filter((n) => n.startsWith('aubrey-') && n !== NAME).map((n) => caches.delete(n))))
		.then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
	const url = new URL(e.request.url);
	if (e.request.method !== 'GET' || url.origin !== self.location.origin) {
		return;
	}
	const key = e.request.mode === 'navigate' ? './' : e.request;
	e.respondWith(caches.open(NAME)
		.then((c) => c.match(key, {ignoreSearch: true}))
		.then((hit) => hit || fetch(e.request)));
});
