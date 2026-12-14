// La app se cambió de /amigo/docs/ a /amigo/.
// Este archivo desactiva la versión antigua instalada en /amigo/docs/ para que pase a la nueva dirección.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    await self.registration.unregister();
    const ventanas = await self.clients.matchAll({ type: "window" });
    for (const v of ventanas) v.navigate(v.url);
  })());
});
