import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import webpush from 'web-push'

const app = express()
const PORT = 3000

webpush.setVapidDetails(
    `mailto:${process.env.VAPID_MAIL_TO!}`, // email is required for VAPID to contact you if something goes wrong
    process.env.VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!
)

// Store subscriptions in memory for now
const subscriptions: webpush.PushSubscription[] = []

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.get('/vapid-public-key', (req, res) => {
    res.json({ publicKey: process.env.VAPID_PUBLIC_KEY })
})

app.post('/send-notification', async (req, res) => {
    const { title, body } = req.body
    console.log(`notifying ${subscriptions.length}`)
    await Promise.allSettled(
        subscriptions.map(sub =>
            webpush.sendNotification(sub, JSON.stringify({ title, body }))
        )
    )

    res.json({ status: 'sent' })
})

app.post('/subscribe', (req, res) => {
    console.log('subscribe called')
    const subscription: webpush.PushSubscription = req.body
    subscriptions.push(subscription)
    res.json({ status: 'subscribed' })
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})