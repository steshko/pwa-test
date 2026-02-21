/// <reference lib="webworker" />

// typescript declarations of global service worker variables
declare const self: ServiceWorkerGlobalScope
declare const clients: Clients

import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching'

precacheAndRoute(self.__WB_MANIFEST) // tells service worker to cache assets and js file so app works offline (__WB_MANIFEST is a vite variable)
cleanupOutdatedCaches() // Cleans up old cache files

// event listener for receiving notifications
self.addEventListener('push', event => {
    console.log('push event received', event.data?.text())
    const data = event.data?.json() ?? { title: 'Notification', body: '' }

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: '/icon-192.png'
        })
    )
})

// event listener for when user clicks on notification (currently just opens home screen)
self.addEventListener('notificationclick', event => {
    event.notification.close()
    event.waitUntil(
        clients.openWindow('/')
    )
})