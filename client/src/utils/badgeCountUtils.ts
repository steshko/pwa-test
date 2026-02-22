const BADGE_CACHE = 'badge-count'

export async function getBadgeCount() {
    const cache = await caches.open(BADGE_CACHE)  // cache for storing current count
    const response = await cache.match('count')
    if (!response) return 0
    return (await response.json()).count ?? 0
}

export async function setBadgeCount(count: number) {
    const cache = await caches.open(BADGE_CACHE)
    await cache.put('count', new Response(JSON.stringify({ count })))
    if (self.navigator?.setAppBadge) {
        await self.navigator.setAppBadge(count)
    }
}