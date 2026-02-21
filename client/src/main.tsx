import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {urlBase64ToUint8Array} from './utils/urlBase64ToUint8Array.ts';

const API_URL = import.meta.env.VITE_API_URL

async function unsubscribe() {
    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.getSubscription()
    await subscription?.unsubscribe()
}

async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready // waits for service worker to be loaded (sw.ts)

    // Check if already subscribed
    const existing = await registration.pushManager.getSubscription()
    if (existing) {
        console.log(`subscription exists endpoint: ${existing.endpoint}`)
        return
    }

    const { publicKey } = await fetch(`${API_URL}/vapid-public-key`).then(r => r.json())

    const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
    })

    await fetch(`${API_URL}/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription)
    })
}

// If already granted on startup, subscribe
if (Notification.permission === 'granted') {
    subscribeToPush()
}

// If default, ask for permission
if (Notification.permission === 'default') {
    Notification.requestPermission()
}

// Watch for permission changes
navigator.permissions.query({ name: 'notifications' }).then(permissionStatus => {
    permissionStatus.onchange = () => {
        if (permissionStatus.state === 'granted') {
            subscribeToPush()
        }
    }
})

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)