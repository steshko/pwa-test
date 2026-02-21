import webpush from 'web-push'

/*
  Use this to generate VAPID keys and add them to .env file (or save to database)
  These keys are needed on a per server/app basis
  These keys are needed on a per server/app basis
  These keys prove to Browser's notification system your identity

  Flow of notification
  Your Express server → Browser's push service → User's device
*/
const keys = webpush.generateVAPIDKeys()
console.log('VAPID_PUBLIC_KEY=' + keys.publicKey)
console.log('VAPID_PRIVATE_KEY=' + keys.privateKey)