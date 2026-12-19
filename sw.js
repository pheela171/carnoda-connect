// Нужен Chrome, чтобы страницу можно было установить и она появилась в «Поделиться».
// Ничего не кэшируем: страница маленькая, а точки всё равно уходят только через сеть.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
