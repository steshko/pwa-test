/// <reference lib="webworker" />

// typescript declarations of global service worker variables
import {getBadgeCount, setBadgeCount} from "./utils/badgeCountUtils.ts";

declare const self: ServiceWorkerGlobalScope
declare const clients: Clients

import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching'

precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

self.addEventListener('push', event => {
    console.log('push event received', event.data?.text())
    const data = event.data?.json() ?? { title: 'Notification', body: '' }

    event.waitUntil((async () => {
        const newCount = await getBadgeCount() + 1
        await setBadgeCount(newCount)

        await self.registration.showNotification(data.title, {
            body: data.body,
            icon: '/icon-192.png'
        })
    })())
})

self.addEventListener('notificationclick', event => {
    event.notification.close()
    event.waitUntil(
        clients.openWindow('/')
    )
})