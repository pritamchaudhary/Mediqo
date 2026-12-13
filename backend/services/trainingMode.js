export const trainingMode = () => process.env.NODE_ENV !== 'production' && /^mongodb:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?(?:\/|$)/.test(process.env.MONGODB_URI || '')
